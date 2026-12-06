"use client";
import { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import RichTextEditor from "../../../RichTextEditor";
import { newId, QUESTION_TYPES, type Question, type QuestionType } from "../../../types";

export default function QuestionEditor({
  question,
  onCancel,
  onSave,
  onDraftChange,
}: {
  question: Question;
  onCancel: () => void;
  onSave: (q: Question) => void;
  onDraftChange: (q: Question) => void;
}) {
  const [draft, setDraftState] = useState<Question>(question);
  const setDraft = (q: Question) => {
    setDraftState(q);
    onDraftChange(q);
  };
  const set = (updates: Partial<Question>) => setDraft({ ...draft, ...updates });

  const changeType = (type: QuestionType) => {
    const updates: Partial<Question> = { type };
    if (type === "MULTIPLE_CHOICE" && draft.choices.length === 0) {
      updates.choices = [
        { _id: newId(), text: "", correct: true },
        { _id: newId(), text: "", correct: false },
      ];
    }
    if (type === "FILL_IN_BLANK" && draft.answers.length === 0) updates.answers = [""];
    set(updates);
  };
  const input = "rounded border border-neutral-300 px-2 py-1";

  return (
    <div className="wd-question-editor rounded border border-neutral-400">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-300 bg-neutral-100 p-3">
        <input className={`${input} flex-1`} placeholder="Question title" value={draft.title}
          onChange={(e) => set({ title: e.target.value })} />
        <select className={input} value={draft.type} onChange={(e) => changeType(e.target.value as QuestionType)}>
          {QUESTION_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <label className="flex items-center gap-1 text-sm">pts:
          <input type="number" min={0} className={`${input} w-20`} value={draft.points}
            onChange={(e) => set({ points: Number(e.target.value) })} />
        </label>
      </div>
      <div className="p-3">
        <p className="mb-2 text-sm text-neutral-600">
          {draft.type === "MULTIPLE_CHOICE" && "Enter your question and multiple answers, then select the one correct answer."}
          {draft.type === "TRUE_FALSE" && "Enter your question text, then select if True or False is the correct answer."}
          {draft.type === "FILL_IN_BLANK" && "Enter your question text, then define all possible correct answers for the blank. Answers are not case sensitive."}
        </p>
        <label className="block text-sm font-semibold">Question:</label>
        <div className="mb-3">
          <RichTextEditor value={draft.question} onChange={(html) => set({ question: html })} />
        </div>
        <label className="block text-sm font-semibold">Answers:</label>
        {draft.type === "MULTIPLE_CHOICE" && (
          <div className="space-y-2">
            {draft.choices.map((c) => (
              <div key={c._id} className="flex items-start gap-2">
                <label className="flex items-center gap-1 pt-1 text-sm">
                  <input type="radio" name={`correct-${draft._id}`} checked={c.correct}
                    onChange={() => set({ choices: draft.choices.map((x) => ({ ...x, correct: x._id === c._id })) })} />
                  <span className={c.correct ? "font-semibold text-green-700" : "text-neutral-600"}>{c.correct ? "Correct Answer" : "Possible Answer"}</span>
                </label>
                <textarea rows={2} className={`${input} flex-1`} placeholder="Answer text" value={c.text}
                  onChange={(e) => set({ choices: draft.choices.map((x) => (x._id === c._id ? { ...x, text: e.target.value } : x)) })} />
                <button type="button" title="Remove answer" className="pt-1 text-red-600"
                  onClick={() => set({ choices: draft.choices.filter((x) => x._id !== c._id) })}><FaTrash /></button>
              </div>
            ))}
            <button type="button" className="inline-flex items-center gap-1 text-sm text-red-600"
              onClick={() => set({ choices: [...draft.choices, { _id: newId(), text: "", correct: draft.choices.length === 0 }] })}>
              <FaPlus /> Add Another Answer
            </button>
          </div>
        )}
        {draft.type === "TRUE_FALSE" && (
          <div className="space-y-1">
            {[true, false].map((v) => (
              <label key={String(v)} className="flex items-center gap-2">
                <input type="radio" name={`tf-${draft._id}`} checked={draft.correctBoolean === v}
                  onChange={() => set({ correctBoolean: v })} />
                <span className={draft.correctBoolean === v ? "font-semibold text-green-700" : ""}>{v ? "True" : "False"}</span>
              </label>
            ))}
          </div>
        )}
        {draft.type === "FILL_IN_BLANK" && (
          <div className="space-y-2">
            {draft.answers.map((a, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-sm text-neutral-600">Possible Answer</span>
                <input className={`${input} flex-1`} placeholder="Correct answer" value={a}
                  onChange={(e) => set({ answers: draft.answers.map((x, j) => (j === i ? e.target.value : x)) })} />
                <button type="button" title="Remove answer" className="text-red-600"
                  onClick={() => set({ answers: draft.answers.filter((_, j) => j !== i) })}><FaTrash /></button>
              </div>
            ))}
            <button type="button" className="inline-flex items-center gap-1 text-sm text-red-600"
              onClick={() => set({ answers: [...draft.answers, ""] })}>
              <FaPlus /> Add Another Answer
            </button>
          </div>
        )}
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={onCancel} className="wd-question-cancel rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm">Cancel</button>
          <button type="button" onClick={() => onSave(draft)} className="wd-question-save rounded bg-red-600 px-3 py-1.5 text-sm text-white">Update Question</button>
        </div>
      </div>
    </div>
  );
}
