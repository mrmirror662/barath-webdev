"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAccountContext } from "../AccountContext";

export default function Signup() {
  const [user, setUser] = useState({
    username: "", password: "", verify: "", firstName: "", lastName: "", role: "STUDENT",
  });
  const [error, setError] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signup = async () => {
    if (!user.username || !user.password) {
      setError("Username and password are required");
      return;
    }
    if (user.password !== user.verify) {
      setError("Passwords do not match");
      return;
    }
    try {
      const { verify, ...rest } = user;
      const created = await client.signup(rest);
      setCurrentUser(created);
      router.push("/dashboard");
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "Unable to sign up");
    }
  };

  const input = "mb-2 w-full rounded border border-neutral-300 px-3 py-2";
  return (
    <div id="wd-signup-screen" className="max-w-sm">
      <h1 className="mb-3 text-2xl font-semibold">Sign up</h1>
      {error && <p id="wd-signup-error" className="mb-2 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <label className="block text-sm" htmlFor="wd-signup-username">Username</label>
      <input id="wd-signup-username" placeholder="username" className={`wd-username ${input}`}
        value={user.username} onChange={(e) => setUser({ ...user, username: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-signup-password">Password</label>
      <input id="wd-signup-password" placeholder="password" type="password" className={`wd-password ${input}`}
        value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-signup-verify">Verify password</label>
      <input id="wd-signup-verify" placeholder="verify password" type="password" className={`wd-password-verify ${input}`}
        value={user.verify} onChange={(e) => setUser({ ...user, verify: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-signup-first">First name</label>
      <input id="wd-signup-first" placeholder="first name" className={input}
        value={user.firstName} onChange={(e) => setUser({ ...user, firstName: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-signup-last">Last name</label>
      <input id="wd-signup-last" placeholder="last name" className={input}
        value={user.lastName} onChange={(e) => setUser({ ...user, lastName: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-signup-role">I am a</label>
      <select id="wd-signup-role" className={input} value={user.role}
        onChange={(e) => setUser({ ...user, role: e.target.value })}>
        <option value="STUDENT">Student</option>
        <option value="FACULTY">Faculty</option>
      </select>
      <button type="button" id="wd-signup-btn" onClick={signup}
        className="mb-2 w-full rounded bg-blue-600 px-3 py-2 text-white">
        Sign up
      </button>
      <Link href="/account/signin">Sign in</Link>
    </div>
  );
}
