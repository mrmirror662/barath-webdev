"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function EditorTabs({ cid, qid, points, published }: { cid: string; qid: string; points: number; published: boolean }) {
  const pathname = usePathname() ?? "";
  const onQuestions = pathname.endsWith("/questions");
  const tab = (active: boolean) =>
    `rounded-t border px-4 py-2 no-underline ${active ? "border-neutral-300 border-b-white bg-white text-black" : "border-transparent text-red-600"}`;
  return (
    <div className="mb-4">
      <div className="mb-2 flex justify-end gap-4 text-sm">
        <span>Points {points}</span>
        <span>{published ? "✅ Published" : "🚫 Not Published"}</span>
      </div>
      <div className="flex border-b border-neutral-300">
        <Link href={`/courses/${cid}/quizzes/${qid}/edit`} id="wd-quiz-details-tab" className={tab(!onQuestions)}>Details</Link>
        <Link href={`/courses/${cid}/quizzes/${qid}/edit/questions`} id="wd-quiz-questions-tab" className={tab(onQuestions)}>Questions</Link>
      </div>
    </div>
  );
}
