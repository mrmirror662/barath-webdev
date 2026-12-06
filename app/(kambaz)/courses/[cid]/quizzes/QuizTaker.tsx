"use client";
import { useMemo, useState } from "react";
import type { Answers, Question, Quiz } from "./types";

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function QuestionInput({
  question,
  value,
  onChange,
  disabled,
  shuffleChoices,
}: {
  question: Question;
  value: string | undefined;
  onChange: (value: string) => void;
  disabled?: boolean;
  shuffleChoices?: boolean;
}) {
  const choices = useMemo(
    () => (shuffleChoices ? shuffle(question.choices || []) : question.choices || []),
    [question, shuffleChoices],
  );
  if (question.type === "TRUE_FALSE") {
    return (
      <div className="space-y-1">
        {["true", "false"].map((v) => (
          <label key={v} className="flex items-center gap-2">
            <input type="radio" name={`answer-${question._id}`} value={v} disabled={disabled}
              checked={value === v} onChange={() => onChange(v)} />
            {v === "true" ? "True" : "False"}
          </label>
        ))}
      </div>
    );
  }
  if (question.type === "FILL_IN_BLANK") {
    return (
      <input className="w-full max-w-md rounded border border-neutral-300 px-2 py-1" placeholder="Your answer"
        disabled={disabled} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    );
  }
  return (
    <div className="space-y-1">
      {choices.map((c) => (
        <label key={c._id} className="flex items-center gap-2">
          <input type="radio" name={`answer-${question._id}`} value={c._id} disabled={disabled}
            checked={value === c._id} onChange={() => onChange(c._id)} />
          {c.text}
        </label>
      ))}
    </div>
  );
}

export default function QuizTaker({
  quiz,
  onSubmit,
}: {
  quiz: Quiz;
  onSubmit: (answers: Answers) => void;
}) {
  const [answers, setAnswers] = useState<Answers>({});
  const [index, setIndex] = useState(0);
  const questions = quiz.questions || [];
  const shown = quiz.oneQuestionAtATime ? questions.slice(index, index + 1) : questions;
  const locked = (q: Question) =>
    quiz.lockQuestionsAfterAnswering && quiz.oneQuestionAtATime && questions.indexOf(q) < index;

  if (questions.length === 0) {
    return <p className="text-neutral-600">This quiz has no questions yet.</p>;
  }
  return (
    <div id="wd-quiz-taker">
      {shown.map((q) => (
        <div key={q._id} className="mb-4 rounded border border-neutral-300">
          <div className="flex justify-between bg-neutral-100 px-3 py-2 font-semibold">
            <span>Question {questions.indexOf(q) + 1}{q.title ? `: ${q.title}` : ""}</span>
            <span>{q.points} pts</span>
          </div>
          <div className="p-3">
            <div className="mb-3" dangerouslySetInnerHTML={{ __html: q.question }} />
            <QuestionInput question={q} value={answers[q._id]} disabled={locked(q)} shuffleChoices={quiz.shuffleAnswers}
              onChange={(v) => setAnswers({ ...answers, [q._id]: v })} />
          </div>
        </div>
      ))}
      {quiz.oneQuestionAtATime && (
        <div className="mb-3 flex items-center gap-2">
          <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}
            className="rounded border border-neutral-300 px-3 py-1.5 text-sm disabled:opacity-40">Previous</button>
          <span className="text-sm">Question {index + 1} of {questions.length}</span>
          <button type="button" disabled={index >= questions.length - 1} onClick={() => setIndex(index + 1)}
            className="rounded border border-neutral-300 px-3 py-1.5 text-sm disabled:opacity-40">Next</button>
        </div>
      )}
      <button type="button" id="wd-submit-quiz" onClick={() => onSubmit(answers)}
        className="rounded bg-red-600 px-4 py-2 text-white">Submit Quiz</button>
    </div>
  );
}
