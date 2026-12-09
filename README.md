# Kambaz Quizzes — Web Development Final Project

Kambaz is a learning management system built in CS 4550 / CS 5610. This final project adds a **Quizzes** section: faculty create, edit, preview, and publish quizzes; students take them and see their scores.

- **Client (this repo):** Next.js 16, React 19, Tailwind CSS, Zustand, axios
- **Server:** [webdev-server](https://github.com/mrmirror662/webdev-server) — Node.js, Express, Mongoose, MongoDB Atlas
- **Design and user document:** [public/docs/design-and-user-guide.pdf](public/docs/design-and-user-guide.pdf) — goals, architecture, data model, API, design decisions, and user guides for faculty and students
- **Live app:** https://barath-webdev-git-project-thyself1.vercel.app · **Live API:** https://webdev-server-project-6x6m.onrender.com

## Features

- **Accounts** — sign up as Faculty or Student, sign in, edit profile, sign out.
- **Courses per user** — faculty see the courses they created; students enroll from *Enroll in courses* and see only their enrolled courses. Only faculty can edit course content.
- **Quiz list** — per course, empty-state message, `+ Quiz`, publish/unpublish (🚫/✅), context menu (Edit, Delete, Publish, Sort), availability, due date, points, question count, and the student's last score.
- **Quiz details** — summary of every quiz setting for faculty; Start/Retake button for students.
- **Quiz editor** — *Details* tab (title, rich-text instructions, type, group, shuffle, time limit, attempts, show correct answers, access code, one question at a time, webcam, lock questions, due/available/until dates) and *Questions* tab.
- **Question types** — multiple choice (any number of choices, one correct), true/false, and fill in the blank (any number of case-insensitive answers). Points total updates automatically.
- **Preview** — faculty take the quiz as a student would and see what they got wrong; nothing is saved.
- **Attempts** — student answers and scores are stored per student, graded on the server, limited by *How Many Attempts*, and the last attempt is shown with ✓/✗.

## Running locally

```bash
# server (sibling folder webdev-server)
cd ../webdev-server
npm install
echo "DATABASE_CONNECTION_STRING=mongodb://127.0.0.1:27017/kambaz" > .env
npm run dev            # http://localhost:4000

# client
cd ../barath-webdev
npm install
echo "NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000" > .env.development
npm run dev            # http://localhost:3000
```

Open http://localhost:3000, sign up as Faculty, create a course, then open **Quizzes** in the course navigation.

## Project structure

- `app/(kambaz)/account` — sign in, sign up, profile, account context
- `app/(kambaz)/dashboard` — role-aware dashboard and enrollment
- `app/(kambaz)/courses/[cid]/quizzes` — quiz list, details, editor, questions editor, preview, take
- `app/labs` — weekly lab exercises
