import { FaCheck, FaTimes } from "react-icons/fa";
import type { Answers, Question, Quiz } from "./types";

function answerText(q: Question, answer: string | undefined) {
  if (answer === undefined || answer === "") return "No answer";
  if (q.type === "TRUE_FALSE") return answer === "true" ? "True" : "False";
  if (q.type === "FILL_IN_BLANK") return answer;
  return q.choices.find((c) => c._id === answer)?.text ?? "No answer";
}
function correctText(q: Question) {
  if (q.type === "TRUE_FALSE") return q.correctBoolean ? "True" : "False";
  if (q.type === "FILL_IN_BLANK") return q.answers.filter(Boolean).join(", ");
  return q.choices.find((c) => c.correct)?.text ?? "";
}

export default function AttemptResults({
  quiz,
  answers,
  results,
  score,
  total,
  submittedAt,
  attemptNumber,
}: {
  quiz: Quiz;
  answers: Answers;
  results: Record<string, boolean>;
  score: number;
  total: number;
  submittedAt?: string;
  attemptNumber?: number;
}) {
  const dueEnd = quiz.dueDate ? new Date(quiz.dueDate.length === 10 ? `${quiz.dueDate}T23:59:59` : quiz.dueDate).getTime() : 0;
  const showCorrect =
    quiz.showCorrectAnswers === "Immediately" ||
    (quiz.showCorrectAnswers === "After Due Date" && (!quiz.dueDate || Date.now() > dueEnd));
  return (
    <div id="wd-attempt-results">
      <div className="mb-3 rounded bg-neutral-100 p-3">
        <div id="wd-attempt-score" className="text-xl font-semibold">Score: {score} out of {total}</div>
        {submittedAt && (
          <div className="text-sm text-neutral-600">
            {attemptNumber ? `Attempt ${attemptNumber} · ` : ""}Submitted {new Date(submittedAt).toLocaleString()}
          </div>
        )}
      </div>
      {quiz.questions.map((q, i) => {
        const correct = !!results[q._id];
        return (
          <div key={q._id}
            className={`mb-3 rounded border-2 ${correct ? "border-green-500" : "border-red-500"}`}>
            <div className={`flex items-center justify-between px-3 py-2 font-semibold ${correct ? "bg-green-50" : "bg-red-50"}`}>
              <span className="flex items-center gap-2">
                {correct ? <FaCheck className="text-green-600" /> : <FaTimes className="text-red-600" />}
                Question {i + 1}{q.title ? `: ${q.title}` : ""}
              </span>
              <span>{correct ? q.points : 0} / {q.points} pts</span>
            </div>
            <div className="p-3">
              <div className="mb-2" dangerouslySetInnerHTML={{ __html: q.question }} />
              <div className={correct ? "text-green-700" : "text-red-700"}>
                Your answer: <b>{answerText(q, answers[q._id])}</b>
              </div>
              {!correct && showCorrect && (
                <div className="text-green-700">Correct answer: <b>{correctText(q)}</b></div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
