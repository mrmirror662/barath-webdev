export type Choice = { _id: string; text: string; correct: boolean };
export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";
export type Question = {
  _id: string;
  type: QuestionType;
  title: string;
  points: number;
  question: string;
  choices: Choice[];
  correctBoolean: boolean;
  answers: string[];
};
export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string;
  quizType: string;
  points: number;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  dueDate: string;
  availableDate: string;
  untilDate: string;
  published: boolean;
  questions: Question[];
};
export type Answers = Record<string, string>;
export type Attempt = {
  _id: string;
  quiz: string;
  user: string;
  answers: Answers;
  results: Record<string, boolean>;
  score: number;
  total: number;
  attemptNumber: number;
  submittedAt: string;
};

export const QUESTION_TYPES: { value: QuestionType; label: string }[] = [
  { value: "MULTIPLE_CHOICE", label: "Multiple Choice" },
  { value: "TRUE_FALSE", label: "True/False" },
  { value: "FILL_IN_BLANK", label: "Fill in the Blank" },
];

export const newId = () =>
  Math.random().toString(36).slice(2) + Date.now().toString(36);

export function newQuestion(): Question {
  return {
    _id: newId(),
    type: "MULTIPLE_CHOICE",
    title: "New Question",
    points: 1,
    question: "",
    choices: [
      { _id: newId(), text: "", correct: true },
      { _id: newId(), text: "", correct: false },
    ],
    correctBoolean: true,
    answers: [""],
  };
}

export function totalPoints(questions: Question[] = []) {
  return questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);
}

export function isCorrect(question: Question, answer: string | undefined) {
  if (answer === undefined || answer === null || answer === "") return false;
  if (question.type === "TRUE_FALSE") return answer === String(question.correctBoolean);
  if (question.type === "FILL_IN_BLANK") {
    const given = answer.trim().toLowerCase();
    return (question.answers || []).some((a) => a.trim().toLowerCase() === given);
  }
  return !!question.choices.find((c) => c._id === answer)?.correct;
}

export function gradeQuiz(quiz: Quiz, answers: Answers) {
  let score = 0;
  const results: Record<string, boolean> = {};
  for (const q of quiz.questions || []) {
    const correct = isCorrect(q, answers[q._id]);
    results[q._id] = correct;
    if (correct) score += Number(q.points) || 0;
  }
  return { score, results, total: totalPoints(quiz.questions) };
}

export function formatDate(value?: string) {
  if (!value) return "No date";
  const d = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function startOfDay(value: string) {
  return new Date(value.length === 10 ? `${value}T00:00:00` : value).getTime();
}
function endOfDay(value: string) {
  return new Date(value.length === 10 ? `${value}T23:59:59` : value).getTime();
}

export function availability(quiz: Quiz, now = Date.now()) {
  if (quiz.availableDate && now < startOfDay(quiz.availableDate)) {
    return `Not available until ${formatDate(quiz.availableDate)}`;
  }
  if (quiz.untilDate && now > endOfDay(quiz.untilDate)) return "Closed";
  return "Available";
}

export function attemptsAllowed(quiz: Quiz) {
  return quiz.multipleAttempts ? Math.max(1, Number(quiz.howManyAttempts) || 1) : 1;
}
