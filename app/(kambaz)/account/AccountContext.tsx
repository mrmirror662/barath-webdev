"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type User = {
  _id: string;
  username: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role: string;
  loginId?: string;
  section?: string;
};

type AccountContextValue = {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  loaded: boolean;
};

const STORAGE_KEY = "kambaz-current-user";
const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [currentUser, setUser] = useState<User | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);
  const setCurrentUser = (user: User | null) => {
    setUser(user);
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };
  return (
    <AccountContext.Provider value={{ currentUser, setCurrentUser, loaded }}>
      {children}
    </AccountContext.Provider>
  );
}

export function useAccountContext() {
  const value = useContext(AccountContext);
  if (!value) {
    throw new Error("useAccountContext must be used inside AccountProvider");
  }
  return value;
}

export function isFaculty(user: User | null) {
  return !!user && (user.role === "FACULTY" || user.role === "ADMIN");
}
