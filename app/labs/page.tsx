import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Barath Keshav Basavapatna Keshav</h1>
      <p id="wd-section">CS5610 Web Development · Section 9 · Fall 2026</p>
      <a
        id="wd-github"
        href="https://github.com/mrmirror662/barath-webdev"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository
      </a>
      <br />
      <a
        id="wd-server-github"
        href="https://github.com/mrmirror662/webdev-server"
        target="_blank"
        rel="noopener noreferrer"
      >
        Server GitHub Repository
      </a>
      <br />
      <a
        id="wd-server"
        href="https://webdev-server-project-6x6m.onrender.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Server
      </a>
      <ul>
        <li>
          <Link href="/labs/lab1" id="wd-lab1-link">
            Lab 1: HTML Examples
          </Link>
        </li>
        <li>
          <Link href="/labs/lab2" id="wd-lab2-link">
            Lab 2: CSS Basics
          </Link>
        </li>
        <li>
          <Link href="/labs/lab3" id="wd-lab3-link">
            Lab 3: JavaScript Fundamentals
          </Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">
            Lab 5
          </Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">
            Lab 6
          </Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}
