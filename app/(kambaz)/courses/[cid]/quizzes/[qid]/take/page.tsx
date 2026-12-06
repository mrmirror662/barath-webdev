"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../client";
import QuizTaker from "../../QuizTaker";
import { attemptsAllowed, availability, type Answers, type Quiz } from "../../types";
import { isFaculty, useAccountContext } from "../../../../../account/AccountContext";

export default function TakeQuiz() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    if (isFaculty(currentUser)) {
      router.replace(`/courses/${cid}/quizzes/${qid}/preview`);
      return;
    }
    Promise.all([client.findQuizById(qid), client.findAttemptsSummary(qid, currentUser._id)]).then(([q, s]) => {
      if (!q.published || s.count >= attemptsAllowed(q) || availability(q) !== "Available") {
        router.replace(`/courses/${cid}/quizzes/${qid}`);
        return;
      }
      setQuiz(q);
    });
  }, [qid, currentUser]);

  const submit = async (answers: Answers) => {
    if (!currentUser || submitting) return;
    setSubmitting(true);
    try {
      await client.submitAttempt(qid, currentUser._id, answers);
      router.push(`/courses/${cid}/quizzes/${qid}`);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "Unable to submit the quiz");
      setSubmitting(false);
    }
  };

  if (!quiz) return <p>Loading…</p>;
  return (
    <div id="wd-take-quiz">
      <h2 className="mb-1 text-2xl font-semibold">{quiz.title}</h2>
      <p className="mb-3 text-sm text-neutral-600">Started {new Date().toLocaleString()} · Time Limit {quiz.timeLimit} Minutes</p>
      {quiz.description && <div className="mb-3" dangerouslySetInnerHTML={{ __html: quiz.description }} />}
      {error && <p className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <QuizTaker quiz={quiz} onSubmit={submit} />
    </div>
  );
}
