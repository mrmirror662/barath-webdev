import axios from "axios";
import type { Answers, Attempt, Quiz } from "./types";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export const findQuizzesForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/quizzes`);
  return data as Quiz[];
};
export const createQuiz = async (courseId: string, quiz: Partial<Quiz>) => {
  const { data } = await axios.post(`${COURSES_API}/${courseId}/quizzes`, quiz);
  return data as Quiz;
};
export const findQuizById = async (quizId: string) => {
  const { data } = await axios.get(`${QUIZZES_API}/${quizId}`);
  return data as Quiz;
};
export const updateQuiz = async (quizId: string, updates: Partial<Quiz>) => {
  const { data } = await axios.put(`${QUIZZES_API}/${quizId}`, updates);
  return data as Quiz;
};
export const deleteQuiz = async (quizId: string) => {
  const { data } = await axios.delete(`${QUIZZES_API}/${quizId}`);
  return data;
};
export const findAttemptsSummary = async (quizId: string, userId: string) => {
  const { data } = await axios.get(`${QUIZZES_API}/${quizId}/attempts/${userId}`);
  return data as { count: number; last: Attempt | null };
};
export const submitAttempt = async (quizId: string, userId: string, answers: Answers) => {
  const { data } = await axios.post(`${QUIZZES_API}/${quizId}/attempts/${userId}`, { answers });
  return data as Attempt;
};
export const findLastAttemptsForCourse = async (courseId: string, userId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/quizzes/attempts/${userId}`);
  return data as Attempt[];
};
