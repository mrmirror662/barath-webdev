"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAccountContext } from "../AccountContext";

export default function Signin() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signin = async () => {
    try {
      const user = await client.signin(credentials);
      setCurrentUser(user);
      router.push("/dashboard");
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "Unable to sign in. Check the server and try again.");
    }
  };

  return (
    <div id="wd-signin-screen" className="max-w-sm">
      <h1 className="mb-3 text-2xl font-semibold">Sign in</h1>
      {error && <p id="wd-signin-error" className="mb-2 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <label htmlFor="wd-username" className="block text-sm">Username</label>
      <input placeholder="username" id="wd-username" value={credentials.username}
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })} />
      <label htmlFor="wd-password" className="block text-sm">Password</label>
      <input placeholder="password" type="password" id="wd-password" value={credentials.password}
        className="mb-3 w-full rounded border border-neutral-300 px-3 py-2"
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
        onKeyDown={(e) => { if (e.key === "Enter") signin(); }} />
      <button type="button" onClick={signin} id="wd-signin-btn"
        className="mb-2 w-full rounded bg-blue-600 px-3 py-2 text-white">
        Sign in
      </button>
      <Link href="/account/signup" id="wd-signup-link">Sign up</Link>
    </div>
  );
}
