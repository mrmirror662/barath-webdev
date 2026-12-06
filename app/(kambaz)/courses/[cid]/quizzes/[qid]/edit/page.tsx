"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../client";
import RichTextEditor from "../../RichTextEditor";
import EditorTabs from "./EditorTabs";
import { totalPoints, type Quiz } from "../../types";
import { isFaculty, useAccountContext } from "../../../../../account/AccountContext";

export default function QuizDetailsEditor() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser, loaded } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  useEffect(() => { client.findQuizById(qid).then(setQuiz); }, [qid]);

  if (!loaded) return <p>Loading…</p>;
  if (!isFaculty(currentUser)) return <p>Only faculty can edit quizzes.</p>;
  if (!quiz) return <p>Loading…</p>;

  const set = (updates: Partial<Quiz>) => setQuiz({ ...quiz, ...updates });
  const save = async (publish: boolean) => {
    const { questions, ...details } = quiz;
    await client.updateQuiz(qid, publish ? { ...details, published: true } : details);
    router.push(publish ? `/courses/${cid}/quizzes` : `/courses/${cid}/quizzes/${qid}`);
  };
  const input = "w-full rounded border border-neutral-300 px-2 py-1";
  const check = (label: string, key: keyof Quiz, id: string) => (
    <label className="flex items-center gap-2" htmlFor={id}>
      <input id={id} type="checkbox" checked={!!quiz[key]} onChange={(e) => set({ [key]: e.target.checked } as Partial<Quiz>)} />
      {label}
    </label>
  );

  return (
    <div id="wd-quiz-details-editor">
      <EditorTabs cid={cid} qid={qid} points={totalPoints(quiz.questions)} published={quiz.published} />
      <label className="block text-sm font-semibold" htmlFor="wd-quiz-title">Title</label>
      <input id="wd-quiz-title" placeholder="Quiz title" className={`${input} mb-3`} value={quiz.title}
        onChange={(e) => set({ title: e.target.value })} />
      <label className="block text-sm font-semibold">Quiz Instructions</label>
      <div className="mb-4">
        <RichTextEditor id="wd-quiz-description" value={quiz.description} onChange={(description) => set({ description })} />
      </div>
      <div className="grid max-w-2xl grid-cols-[max-content_1fr] items-center gap-x-4 gap-y-3">
        <label className="text-right" htmlFor="wd-quiz-type">Quiz Type</label>
        <select id="wd-quiz-type" className={input} value={quiz.quizType} onChange={(e) => set({ quizType: e.target.value })}>
          {["Graded Quiz", "Practice Quiz", "Graded Survey", "Ungraded Survey"].map((t) => <option key={t}>{t}</option>)}
        </select>
        <span className="text-right">Points</span>
        <span id="wd-quiz-points">{totalPoints(quiz.questions)} (sum of question points)</span>
        <label className="text-right" htmlFor="wd-quiz-group">Assignment Group</label>
        <select id="wd-quiz-group" className={input} value={quiz.assignmentGroup} onChange={(e) => set({ assignmentGroup: e.target.value })}>
          {["Quizzes", "Exams", "Assignments", "Project"].map((g) => <option key={g}>{g}</option>)}
        </select>
        <span className="self-start text-right">Options</span>
        <div className="space-y-2">
          {check("Shuffle Answers", "shuffleAnswers", "wd-quiz-shuffle")}
          <label className="flex items-center gap-2" htmlFor="wd-quiz-time-limit">
            Time Limit
            <input id="wd-quiz-time-limit" type="number" min={0} className="w-20 rounded border border-neutral-300 px-2 py-1"
              value={quiz.timeLimit} onChange={(e) => set({ timeLimit: Number(e.target.value) })} /> Minutes
          </label>
          {check("Allow Multiple Attempts", "multipleAttempts", "wd-quiz-multiple")}
          {quiz.multipleAttempts && (
            <label className="flex items-center gap-2 ps-6" htmlFor="wd-quiz-attempts">
              How Many Attempts
              <input id="wd-quiz-attempts" type="number" min={1} className="w-20 rounded border border-neutral-300 px-2 py-1"
                value={quiz.howManyAttempts} onChange={(e) => set({ howManyAttempts: Number(e.target.value) })} />
            </label>
          )}
          <label className="flex items-center gap-2" htmlFor="wd-quiz-show-correct">
            Show Correct Answers
            <select id="wd-quiz-show-correct" className="rounded border border-neutral-300 px-2 py-1" value={quiz.showCorrectAnswers}
              onChange={(e) => set({ showCorrectAnswers: e.target.value })}>
              {["Immediately", "After Due Date", "Never"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2" htmlFor="wd-quiz-access-code">
            Access Code
            <input id="wd-quiz-access-code" placeholder="Blank for none" className="rounded border border-neutral-300 px-2 py-1"
              value={quiz.accessCode} onChange={(e) => set({ accessCode: e.target.value })} />
          </label>
          {check("One Question at a Time", "oneQuestionAtATime", "wd-quiz-one-at-a-time")}
          {check("Webcam Required", "webcamRequired", "wd-quiz-webcam")}
          {check("Lock Questions After Answering", "lockQuestionsAfterAnswering", "wd-quiz-lock")}
        </div>
        <span className="self-start text-right">Assign</span>
        <div className="space-y-2 rounded border border-neutral-300 p-3">
          <label className="block" htmlFor="wd-quiz-due">Due
            <input id="wd-quiz-due" type="date" className={input} value={quiz.dueDate} onChange={(e) => set({ dueDate: e.target.value })} />
          </label>
          <div className="flex gap-2">
            <label className="block flex-1" htmlFor="wd-quiz-available">Available from
              <input id="wd-quiz-available" type="date" className={input} value={quiz.availableDate} onChange={(e) => set({ availableDate: e.target.value })} />
            </label>
            <label className="block flex-1" htmlFor="wd-quiz-until">Until
              <input id="wd-quiz-until" type="date" className={input} value={quiz.untilDate} onChange={(e) => set({ untilDate: e.target.value })} />
            </label>
          </div>
        </div>
      </div>
      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <button type="button" id="wd-quiz-cancel" onClick={() => router.push(`/courses/${cid}/quizzes`)}
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5">Cancel</button>
        <button type="button" id="wd-quiz-save-publish" onClick={() => save(true)}
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5">Save &amp; Publish</button>
        <button type="button" id="wd-quiz-save" onClick={() => save(false)}
          className="rounded bg-red-600 px-4 py-1.5 text-white">Save</button>
      </div>
    </div>
  );
}
