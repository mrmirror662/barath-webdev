import Link from "next/link";

const TEAM = [{ name: "Barath Keshav Basavapatna Keshav", course: "CS5610 Web Development · Section 9 · Fall 2026" }];
const LINKS = [
  { label: "Client GitHub repository", href: "https://github.com/mrmirror662/barath-webdev/tree/project", id: "wd-landing-client-repo" },
  { label: "Server GitHub repository", href: "https://github.com/mrmirror662/webdev-server/tree/project", id: "wd-landing-server-repo" },
  { label: "Deployed API (Render)", href: "https://webdev-server-project-6x6m.onrender.com", id: "wd-landing-server" },
  { label: "Design and user document (PDF)", href: "/docs/design-and-user-guide.pdf", id: "wd-landing-design-doc" },
];

export default function Landing() {
  return (
    <div id="wd-landing" className="max-w-3xl">
      <h1 className="mb-1 text-3xl font-semibold">Kambaz Quizzes</h1>
      <p className="mb-4 text-neutral-700">
        Final project for CS5610 Web Development: a Quizzes section for the Kambaz learning management system.
        Faculty create, edit, preview, and publish quizzes; students take them and see their scores.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <Link href="/account/signin" id="wd-landing-signin" className="rounded bg-red-600 px-4 py-2 text-white no-underline">Sign in to Kambaz</Link>
        <Link href="/account/signup" id="wd-landing-signup" className="rounded border border-neutral-300 px-4 py-2 text-black no-underline">Sign up</Link>
        <Link href="/labs" id="wd-landing-labs" className="rounded border border-neutral-300 px-4 py-2 text-black no-underline">Labs</Link>
      </div>
      <h2 className="mb-2 text-xl font-semibold">Team</h2>
      <table className="mb-6 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Course and section</th>
          </tr>
        </thead>
        <tbody>
          {TEAM.map((member) => (
            <tr key={member.name} className="odd:bg-neutral-50">
              <td className="p-2">{member.name}</td>
              <td className="p-2">{member.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mb-2 text-xl font-semibold">Repositories and deployment</h2>
      <ul className="list-disc ps-6">
        {LINKS.map((link) => (
          <li key={link.id}>
            <a id={link.id} href={link.href} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
