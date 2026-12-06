"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
export default function Lab6Todos() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("New Todo");
  const findAll = async () => setTodos(await client.fetchTodos());
  const findCompleted = async () => setTodos(await client.fetchTodos(true));
  const create = async () => {
    const todo = await client.createTodo({ title, completed: false });
    setTodos([...todos, todo]);
  };
  const toggle = async (todo: client.Todo) => {
    const updated = await client.updateTodo({ ...todo, completed: !todo.completed });
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
  };
  const remove = async (todo: client.Todo) => {
    await client.deleteTodo(todo);
    setTodos(todos.filter((t) => t._id !== todo._id));
  };
  useEffect(() => { findAll(); }, []);
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <a id="wd-lab6-todos-link" className="text-blue-700 underline" href={`${HTTP_SERVER}/lab6/todos`}>
        {HTTP_SERVER}/lab6/todos
      </a>
      <div className="my-2 flex flex-wrap gap-2">
        <button type="button" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white" onClick={findAll}>Find all</button>
        <button type="button" className="rounded bg-green-600 px-3 py-1.5 text-sm text-white" onClick={findCompleted}>Find completed</button>
        <input className="rounded border px-2 py-1" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="button" className="rounded bg-red-600 px-3 py-1.5 text-sm text-white" onClick={create}>Create</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2">
            <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} />
            <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
            <button type="button" className="text-sm text-red-600" onClick={() => remove(todo)}>Delete</button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
