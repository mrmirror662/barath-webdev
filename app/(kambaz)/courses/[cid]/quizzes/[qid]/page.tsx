"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../client";
import AttemptResults from "../AttemptResults";
import { attemptsAllowed, availability, formatDate, totalPoints, type Attempt, type Quiz } from "../types";
import { isFaculty, useAccountContext } from "../../../../account/AccountContext";

const yesNo = (v: boolean) => (v ? "Yes" : "No");

export default function QuizDetails() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser, loaded } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [summary, setSummary] = useState<{ count: number; last: Attempt | null }>({ count: 0, last: null });
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    client.findQuizById(qid).then(setQuiz);
    if (currentUser && !isFaculty(currentUser)) {
      client.findAttemptsSummary(qid, currentUser._id).then(setSummary);
    }
  }, [qid, currentUser]);

  if (!loaded) return <p>Loading…</p>;
  if (!quiz) return <p>Loading…</p>;
  const points = totalPoints(quiz.questions);
  const allowed = attemptsAllowed(quiz);
  const remaining = Math.max(0, allowed - summary.count);

  const start = () => {
    if (quiz.accessCode && code !== quiz.accessCode) {
      setError("Incorrect access code");
      return;
    }
    router.push(`/courses/${cid}/quizzes/${qid}/take`);
  };

  if (!faculty) {
    return (
      <div id="wd-quiz-details-student">
        <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
        <div className="mb-3 text-sm text-neutral-700">
          <b>Due</b> {formatDate(quiz.dueDate)} · <b>Points</b> {points} · <b>Questions</b> {quiz.questions.length} · <b>Time Limit</b> {quiz.timeLimit} Minutes · <b>Allowed Attempts</b> {allowed} · <b>{availability(quiz)}</b>
        </div>
        {quiz.description && <div className="mb-3" dangerouslySetInnerHTML={{ __html: quiz.description }} />}
        <hr className="my-3" />
        {!quiz.published ? (
          <p className="text-neutral-600">This quiz is not available.</p>
        ) : availability(quiz) !== "Available" ? (
          <p id="wd-quiz-unavailable" className="mb-4 rounded bg-neutral-100 p-3">This quiz is {availability(quiz).toLowerCase()}.</p>
        ) : remaining > 0 ? (
          <div className="mb-4">
            <p className="mb-2 text-sm">Attempts used: {summary.count} of {allowed}</p>
            {quiz.accessCode && (
              <input placeholder="Access code" value={code} onChange={(e) => setCode(e.target.value)}
                className="me-2 rounded border border-neutral-300 px-2 py-1" />
            )}
            <button type="button" id="wd-start-quiz" onClick={start}
              className="rounded bg-red-600 px-4 py-2 text-white">
              {summary.count > 0 ? "Retake Quiz" : "Start Quiz"}
            </button>
            {error && <p className="mt-2 text-red-700">{error}</p>}
          </div>
        ) : (
          <p id="wd-no-attempts" className="mb-4 rounded bg-neutral-100 p-3">You have used all {allowed} attempt(s) for this quiz.</p>
        )}
        {summary.last && (
          <>
            <h3 className="mb-2 text-xl font-semibold">Last Attempt</h3>
            <AttemptResults quiz={quiz} answers={summary.last.answers} results={summary.last.results}
              score={summary.last.score} total={summary.last.total}
              submittedAt={summary.last.submittedAt} attemptNumber={summary.last.attemptNumber} />
          </>
        )}
      </div>
    );
  }

  const rows: [string, string][] = [
    ["Quiz Type", quiz.quizType],
    ["Points", String(points)],
    ["Assignment Group", quiz.assignmentGroup],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", String(allowed)],
    ["Show Correct Answers", quiz.showCorrectAnswers],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];
  return (
    <div id="wd-quiz-details">
      <div className="mb-3 flex justify-center gap-2">
        <Link href={`/courses/${cid}/quizzes/${qid}/preview`} id="wd-quiz-preview"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-black no-underline">
          Preview
        </Link>
        <Link href={`/courses/${cid}/quizzes/${qid}/edit`} id="wd-quiz-edit"
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-black no-underline">
          <FaPencilAlt /> Edit
        </Link>
      </div>
      <hr className="mb-3" />
      <h2 className="mb-3 text-2xl font-semibold">{quiz.title}</h2>
      {quiz.description && (
        <div id="wd-quiz-instructions" className="mb-4 rounded border border-neutral-200 bg-neutral-50 p-3 [&_ol]:list-decimal [&_ol]:ps-6 [&_ul]:list-disc [&_ul]:ps-6"
          dangerouslySetInnerHTML={{ __html: quiz.description }} />
      )}
      <dl className="mb-4 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-right font-semibold">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <table className="w-full max-w-2xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Due</th>
            <th className="p-2">Available from</th>
            <th className="p-2">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-2">{formatDate(quiz.dueDate)}</td>
            <td className="p-2">{formatDate(quiz.availableDate)}</td>
            <td className="p-2">{formatDate(quiz.untilDate)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
