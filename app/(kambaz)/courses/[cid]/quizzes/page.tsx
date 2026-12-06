"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaRocket } from "react-icons/fa";
import { IoEllipsisVertical } from "react-icons/io5";
import * as client from "./client";
import { availability, formatDate, totalPoints, type Attempt, type Quiz } from "./types";
import { isFaculty, useAccountContext } from "../../../account/AccountContext";

type SortBy = "name" | "due" | "available";

export default function Quizzes() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser, loaded } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [attempts, setAttempts] = useState<Record<string, Attempt>>({});
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [menu, setMenu] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const [list, last] = await Promise.all([
      client.findQuizzesForCourse(cid),
      currentUser && !faculty ? client.findLastAttemptsForCourse(cid, currentUser._id) : Promise.resolve([] as Attempt[]),
    ]);
    setAttempts(Object.fromEntries(last.map((a) => [a.quiz, a])));
    setQuizzes(list);
    setLoading(false);
  };
  useEffect(() => { if (loaded) load(); }, [cid, currentUser, loaded]);

  const addQuiz = async () => {
    const quiz = await client.createQuiz(cid, { title: "Unnamed Quiz" });
    router.push(`/courses/${cid}/quizzes/${quiz._id}`);
  };
  const togglePublish = async (quiz: Quiz) => {
    const updated = await client.updateQuiz(quiz._id, { published: !quiz.published });
    setQuizzes(quizzes.map((q) => (q._id === quiz._id ? updated : q)));
    setMenu(null);
  };
  const removeQuiz = async (quiz: Quiz) => {
    await client.deleteQuiz(quiz._id);
    setQuizzes(quizzes.filter((q) => q._id !== quiz._id));
    setMenu(null);
  };

  const visible = (faculty ? quizzes : quizzes.filter((q) => q.published)).slice().sort((a, b) => {
    if (sortBy === "name") return a.title.localeCompare(b.title);
    const key = sortBy === "due" ? "dueDate" : "availableDate";
    return (a[key] || "9999").localeCompare(b[key] || "9999");
  });

  return (
    <div id="wd-quizzes">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold">Quizzes</h3>
        <div className="flex items-center gap-2">
          <label className="text-sm" htmlFor="wd-quiz-sort">Sort by</label>
          <select id="wd-quiz-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="rounded border border-neutral-300 px-2 py-1 text-sm">
            <option value="name">Name</option>
            <option value="due">Due date</option>
            <option value="available">Available date</option>
          </select>
          {faculty && (
            <button type="button" id="wd-add-quiz" onClick={addQuiz}
              className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white">
              <FaPlus /> Quiz
            </button>
          )}
        </div>
      </div>
      <div className="rounded-t bg-neutral-200 p-3 font-semibold">▾ Assignment Quizzes</div>
      {!loading && visible.length === 0 && (
        <p id="wd-quizzes-empty" className="border border-t-0 border-neutral-300 p-4 text-neutral-600">
          {faculty ? "No quizzes yet. Click the + Quiz button to add a quiz." : "No quizzes are available yet."}
        </p>
      )}
      <ul id="wd-quiz-list" className="m-0 list-none p-0">
        {visible.map((quiz) => {
          const attempt = attempts[quiz._id];
          return (
            <li key={quiz._id} className="wd-quiz relative flex items-center gap-3 border border-t-0 border-l-4 border-neutral-300 border-l-green-600 p-3">
              <FaRocket className={quiz.published ? "text-green-600" : "text-neutral-400"} />
              <div className="min-w-0 flex-1">
                <Link href={`/courses/${cid}/quizzes/${quiz._id}`} className="wd-quiz-title font-semibold text-black no-underline hover:underline">
                  {quiz.title}
                </Link>
                <div className="text-sm text-neutral-600">
                  <b>{availability(quiz)}</b> | <b>Due</b> {formatDate(quiz.dueDate)} | {totalPoints(quiz.questions)} pts | {quiz.questions.length} Questions
                  {!faculty && (
                    <> | <b>Score:</b> {attempt ? `${attempt.score}/${attempt.total}` : "Not taken"}</>
                  )}
                </div>
              </div>
              {faculty && (
                <>
                  <button type="button" className="wd-quiz-publish text-xl" title={quiz.published ? "Published — click to unpublish" : "Unpublished — click to publish"}
                    onClick={() => togglePublish(quiz)}>
                    {quiz.published ? "✅" : "🚫"}
                  </button>
                  <button type="button" className="wd-quiz-menu-btn text-xl" onClick={() => setMenu(menu === quiz._id ? null : quiz._id)}>
                    <IoEllipsisVertical />
                  </button>
                  {menu === quiz._id && (
                    <div className="wd-quiz-menu absolute top-10 right-2 z-10 w-48 rounded border border-neutral-300 bg-white shadow">
                      <button type="button" className="block w-full px-3 py-2 text-left hover:bg-neutral-100"
                        onClick={() => router.push(`/courses/${cid}/quizzes/${quiz._id}`)}>Edit</button>
                      <button type="button" className="block w-full px-3 py-2 text-left text-red-600 hover:bg-neutral-100"
                        onClick={() => removeQuiz(quiz)}>Delete</button>
                      <button type="button" className="block w-full px-3 py-2 text-left hover:bg-neutral-100"
                        onClick={() => togglePublish(quiz)}>{quiz.published ? "Unpublish" : "Publish"}</button>
                      <div className="border-t border-neutral-200 px-3 pt-2 text-xs text-neutral-500">Sort</div>
                      {(["name", "due", "available"] as SortBy[]).map((s) => (
                        <button key={s} type="button" className="block w-full px-3 py-1.5 text-left text-sm hover:bg-neutral-100"
                          onClick={() => { setSortBy(s); setMenu(null); }}>
                          {sortBy === s ? "✓ " : ""}By {s === "name" ? "name" : s === "due" ? "due date" : "available date"}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
