"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../../client";
import QuizTaker from "../../QuizTaker";
import AttemptResults from "../../AttemptResults";
import { gradeQuiz, type Answers, type Quiz } from "../../types";
import { isFaculty, useAccountContext } from "../../../../../account/AccountContext";

export default function QuizPreview() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { currentUser, loaded } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [key, setKey] = useState(0);
  useEffect(() => { client.findQuizById(qid).then(setQuiz); }, [qid]);

  if (!loaded) return <p>Loading…</p>;
  if (!isFaculty(currentUser)) return <p>Only faculty can preview quizzes.</p>;
  if (!quiz) return <p>Loading…</p>;
  const result = answers ? gradeQuiz(quiz, answers) : null;

  return (
    <div id="wd-quiz-preview-screen">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      <p className="mb-3 rounded bg-red-50 px-3 py-2 text-red-800">This is a preview of the quiz as students see it. Answers are not saved.</p>
      {result && answers ? (
        <>
          <AttemptResults quiz={quiz} answers={answers} results={result.results} score={result.score} total={result.total} />
          <button type="button" className="me-2 rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5"
            onClick={() => { setAnswers(null); setKey(key + 1); }}>Preview Again</button>
        </>
      ) : (
        <QuizTaker key={key} quiz={quiz} onSubmit={setAnswers} />
      )}
      <hr className="my-4" />
      <Link href={`/courses/${cid}/quizzes/${qid}/edit/questions`} id="wd-preview-edit-quiz"
        className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-black no-underline">
        <FaPencilAlt /> Edit Quiz
      </Link>
    </div>
  );
}
