"use client";
import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPencilAlt, FaPlus, FaTrash } from "react-icons/fa";
import * as client from "../../../client";
import EditorTabs from "../EditorTabs";
import QuestionEditor from "./QuestionEditor";
import { newQuestion, QUESTION_TYPES, totalPoints, type Question, type Quiz } from "../../../types";
import { isFaculty, useAccountContext } from "../../../../../../account/AccountContext";

export default function QuizQuestionsEditor() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser, loaded } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [editing, setEditing] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const drafts = useRef<Record<string, Question>>({});
  const saved = useRef<Question[]>([]);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    client.findQuizById(qid).then((q) => {
      setQuiz(q);
      setQuestions(q.questions);
      saved.current = q.questions;
    });
  }, [qid]);

  if (!loaded) return <p>Loading…</p>;
  if (!isFaculty(currentUser)) return <p>Only faculty can edit quizzes.</p>;
  if (!quiz) return <p>Loading…</p>;

  const persist = (next: Question[]) => {
    saved.current = next;
    const run = queue.current.then(() => client.updateQuiz(qid, { questions: next }));
    queue.current = run.catch(() => undefined);
    return run.then((updated) => {
      if (saved.current === next) setQuiz(updated);
    });
  };
  const addQuestion = () => {
    const q = newQuestion();
    setQuestions([...questions, q]);
    setEditing([...editing, q._id]);
  };
  const updateQuestion = async (q: Question) => {
    const next = questions.map((x) => (x._id === q._id ? q : x));
    setQuestions(next);
    setEditing(editing.filter((id) => id !== q._id));
    delete drafts.current[q._id];
    const keep = new Set([...saved.current.map((x) => x._id), q._id]);
    await persist(next.filter((x) => keep.has(x._id)));
  };
  const cancelQuestion = (q: Question) => {
    delete drafts.current[q._id];
    const original = saved.current.find((x) => x._id === q._id);
    setQuestions(original ? questions.map((x) => (x._id === q._id ? original : x)) : questions.filter((x) => x._id !== q._id));
    setEditing(editing.filter((id) => id !== q._id));
  };
  const deleteQuestion = async (q: Question) => {
    setQuestions(questions.filter((x) => x._id !== q._id));
    await persist(saved.current.filter((x) => x._id !== q._id));
  };
  const saveAll = async () => {
    const merged = questions.map((q) => (editing.includes(q._id) && drafts.current[q._id]) || q);
    drafts.current = {};
    await persist(merged);
    setEditing([]);
    setMessage("Questions saved");
    router.push(`/courses/${cid}/quizzes/${qid}`);
  };

  return (
    <div id="wd-quiz-questions-editor">
      <EditorTabs cid={cid} qid={qid} points={totalPoints(questions)} published={quiz.published} />
      <div id="wd-questions-points" className="mb-3 text-right font-semibold">Points: {totalPoints(questions)}</div>
      {questions.length === 0 && <p className="mb-3 text-neutral-600">No questions yet. Click + New Question to add one.</p>}
      <ul id="wd-question-list" className="m-0 list-none space-y-3 p-0">
        {questions.map((q, i) => (
          <li key={q._id}>
            {editing.includes(q._id) ? (
              <QuestionEditor question={q} onCancel={() => cancelQuestion(q)} onSave={updateQuestion}
                onDraftChange={(d) => { drafts.current[q._id] = d; }} />
            ) : (
              <div className="wd-question-preview rounded border border-neutral-300">
                <div className="flex items-center justify-between bg-neutral-100 px-3 py-2">
                  <span className="font-semibold">Question {i + 1}: {q.title} <span className="text-sm font-normal text-neutral-600">({QUESTION_TYPES.find((t) => t.value === q.type)?.label})</span></span>
                  <span className="flex items-center gap-3">
                    <span>{q.points} pts</span>
                    <button type="button" className="wd-question-edit inline-flex items-center gap-1 text-blue-600" onClick={() => setEditing([...editing, q._id])}><FaPencilAlt /> Edit</button>
                    <button type="button" className="text-red-600" title="Delete question" onClick={() => deleteQuestion(q)}><FaTrash /></button>
                  </span>
                </div>
                <div className="p-3">
                  <div className="mb-2" dangerouslySetInnerHTML={{ __html: q.question || "<i>No question text</i>" }} />
                  {q.type === "MULTIPLE_CHOICE" && q.choices.map((c) => (
                    <div key={c._id} className={c.correct ? "font-semibold text-green-700" : ""}>{c.correct ? "✓ " : "○ "}{c.text}</div>
                  ))}
                  {q.type === "TRUE_FALSE" && <div className="text-green-700">Correct: {q.correctBoolean ? "True" : "False"}</div>}
                  {q.type === "FILL_IN_BLANK" && <div className="text-green-700">Correct answers: {q.answers.filter(Boolean).join(", ")}</div>}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="my-4 flex justify-center">
        <button type="button" id="wd-new-question" onClick={addQuestion}
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5">
          <FaPlus /> New Question
        </button>
      </div>
      {message && <p className="text-green-700">{message}</p>}
      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <button type="button" id="wd-questions-cancel" onClick={() => router.push(`/courses/${cid}/quizzes/${qid}`)}
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5">Cancel</button>
        <button type="button" id="wd-questions-save" onClick={saveAll}
          className="rounded bg-red-600 px-4 py-1.5 text-white">Save</button>
      </div>
    </div>
  );
}
