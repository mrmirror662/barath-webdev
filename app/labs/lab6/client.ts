import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6_API = `${HTTP_SERVER}/lab6`;
const USERS_API = `${HTTP_SERVER}/api/users`;
export type Todo = { _id: string; title: string; completed: boolean };
export const fetchStatus = async () => {
  const response = await axios.get(`${LAB6_API}/status`);
  return response.data;
};
export const fetchTodos = async (completed?: boolean) => {
  const url = completed === undefined ? `${LAB6_API}/todos` : `${LAB6_API}/todos?completed=${completed}`;
  const response = await axios.get(url);
  return response.data;
};
export const createTodo = async (todo: { title: string; completed: boolean }) => {
  const response = await axios.post(`${LAB6_API}/todos`, todo);
  return response.data;
};
export const updateTodo = async (todo: Todo) => {
  const response = await axios.put(`${LAB6_API}/todos/${todo._id}`, todo);
  return response.data;
};
export const deleteTodo = async (todo: Todo) => {
  const response = await axios.delete(`${LAB6_API}/todos/${todo._id}`);
  return response.data;
};
export const findUsers = async (query: string) => {
  const response = await axios.get(`${USERS_API}${query}`);
  return response.data;
};
