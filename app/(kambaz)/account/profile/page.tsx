"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAccountContext, type User } from "../AccountContext";

export default function Profile() {
  const [profile, setProfile] = useState<User | null>(null);
  const [message, setMessage] = useState("");
  const { currentUser, setCurrentUser, loaded } = useAccountContext();
  const router = useRouter();

  useEffect(() => {
    if (!loaded) return;
    if (!currentUser) {
      router.push("/account/signin");
      return;
    }
    setProfile(currentUser);
  }, [loaded, currentUser, router]);

  const save = async () => {
    if (!profile) return;
    const saved = await client.updateUser(profile);
    setCurrentUser(saved);
    setMessage("Profile saved");
  };

  const signout = async () => {
    try {
      await client.signout();
    } catch {}
    setCurrentUser(null);
    router.push("/account/signin");
  };

  if (!profile) return null;
  const input = "mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-2";
  return (
    <div id="wd-profile-screen">
      <h3 className="mb-3 text-2xl font-semibold">Profile</h3>
      {message && <p className="mb-2 rounded bg-green-100 px-3 py-2 text-green-800">{message}</p>}
      <label className="block text-sm" htmlFor="wd-username">Username</label>
      <input id="wd-username" className={input} value={profile.username ?? ""}
        onChange={(e) => setProfile({ ...profile, username: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-firstname">First name</label>
      <input id="wd-firstname" className={input} value={profile.firstName ?? ""}
        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-lastname">Last name</label>
      <input id="wd-lastname" className={input} value={profile.lastName ?? ""}
        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-email">Email</label>
      <input id="wd-email" type="email" className={input} value={profile.email ?? ""}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
      <label className="block text-sm" htmlFor="wd-role">Role</label>
      <select id="wd-role" className={input} value={profile.role}
        onChange={(e) => setProfile({ ...profile, role: e.target.value })}>
        <option value="STUDENT">Student</option>
        <option value="FACULTY">Faculty</option>
        <option value="TA">TA</option>
        <option value="ADMIN">Admin</option>
        <option value="USER">User</option>
      </select>
      <button type="button" id="wd-save-profile-btn" onClick={save}
        className="mb-2 block w-full max-w-sm rounded bg-blue-600 px-3 py-2 text-white">
        Save
      </button>
      <button type="button" onClick={signout} id="wd-signout-btn"
        className="block w-full max-w-sm rounded bg-red-600 px-3 py-2 text-white">
        Sign out
      </button>
    </div>
  );
}
