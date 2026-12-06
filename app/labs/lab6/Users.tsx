"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
type User = { _id: string; firstName: string; lastName: string; role: string; email?: string };
export default function Lab6Users() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const load = async (nextRole: string, nextName: string) => {
    const query = nextRole ? `?role=${nextRole}` : nextName ? `?name=${nextName}` : "";
    setUsers(await client.findUsers(query));
  };
  useEffect(() => { load("", ""); }, []);
  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <a id="wd-lab6-users-link" className="text-blue-700 underline" href={`${HTTP_SERVER}/api/users`}>
        {HTTP_SERVER}/api/users
      </a>
      <div className="my-2 flex flex-wrap gap-2">
        <input className="rounded border px-2 py-1" placeholder="Search people" value={name}
          onChange={(e) => { setName(e.target.value); setRole(""); load("", e.target.value); }} />
        <select className="rounded border px-2 py-1" value={role}
          onChange={(e) => { setRole(e.target.value); setName(""); load(e.target.value, ""); }}>
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">{user.firstName} {user.lastName}</td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
    </div>
  );
}
