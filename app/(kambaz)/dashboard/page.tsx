"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import { emptyCourse, useCoursesStore, type Course } from "../store/coursesStore";
import { isFaculty, useAccountContext } from "../account/AccountContext";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [showAll, setShowAll] = useState(false);
  const { currentUser, loaded } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const router = useRouter();

  const reload = async () => {
    if (!currentUser) return;
    const mine = (await client.findCoursesForUser(currentUser._id)) as (Course | null)[];
    setCourses(mine.filter((c): c is Course => !!c));
    if (!faculty) setAllCourses(await client.fetchAllCourses());
  };

  useEffect(() => {
    if (!loaded) return;
    if (!currentUser) {
      router.push("/account/signin");
      return;
    }
    reload();
  }, [loaded, currentUser]);

  const onAddCourse = async () => {
    if (!currentUser) return;
    const { _id, ...rest } = course;
    const created = await client.createCourse(rest);
    await client.enrollIntoCourse(currentUser._id, created._id);
    await reload();
  };
  const onUpdateCourse = async () => {
    await client.updateCourse(course);
    await reload();
  };
  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    await reload();
  };
  const toggleEnrollment = async (c: Course, enrolled: boolean) => {
    if (!currentUser) return;
    if (enrolled) await client.unenrollFromCourse(currentUser._id, c._id);
    else await client.enrollIntoCourse(currentUser._id, c._id);
    await reload();
  };

  if (!currentUser) return null;
  const enrolledIds = courses.map((c) => c._id);
  const input = "mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5";

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title" className="text-3xl font-semibold">Dashboard</h1>
      <hr className="my-2" />
      {faculty && (
        <div id="wd-new-course">
          <h5 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
            New Course
            <button type="button" id="wd-add-new-course-click" onClick={onAddCourse}
              className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white">
              Add
            </button>
            <button type="button" id="wd-update-course-click" onClick={onUpdateCourse}
              className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium">
              Update
            </button>
          </h5>
          <label className="block text-sm" htmlFor="wd-course-name">Name</label>
          <input id="wd-course-name" placeholder="Course name" className={input} value={course.name}
            onChange={(e) => setCourse({ ...course, name: e.target.value })} />
          <label className="block text-sm" htmlFor="wd-course-number">Number</label>
          <input id="wd-course-number" placeholder="Course number" className={input} value={course.number ?? ""}
            onChange={(e) => setCourse({ ...course, number: e.target.value })} />
          <label className="block text-sm" htmlFor="wd-course-start-date">Start date</label>
          <input id="wd-course-start-date" type="date" className={input} value={(course.startDate ?? "").slice(0, 10)}
            onChange={(e) => setCourse({ ...course, startDate: e.target.value })} />
          <label className="block text-sm" htmlFor="wd-course-description">Description</label>
          <textarea id="wd-course-description" placeholder="Description" rows={3} className={input}
            value={course.description ?? ""}
            onChange={(e) => setCourse({ ...course, description: e.target.value })} />
          <hr className="my-2" />
        </div>
      )}
      <h2 id="wd-dashboard-published" className="text-2xl">
        {faculty ? "My Courses" : "Enrolled Courses"} ({courses.length})
      </h2>
      {!faculty && (
        <button type="button" id="wd-show-all-courses" onClick={async () => {
            if (!showAll) await reload();
            setShowAll(!showAll);
          }}
          className="my-2 rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white">
          {showAll ? "Show my courses" : "Enroll in courses"}
        </button>
      )}
      <hr className="my-2" />
      {courses.length === 0 && !showAll && (
        <p className="text-neutral-600">
          {faculty ? "You have not created any courses yet. Fill in New Course and click Add." : "You are not enrolled in any course yet. Click Enroll in courses."}
        </p>
      )}
      <div id="wd-dashboard-courses" className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {(showAll ? allCourses : courses).map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            canEdit={faculty}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
            enrolled={faculty ? null : enrolledIds.includes(c._id)}
            onToggleEnrollment={() => toggleEnrollment(c, enrolledIds.includes(c._id))}
          />
        ))}
      </div>
    </div>
  );
}
