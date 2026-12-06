"use client";
import type { ReactNode } from "react";
import { isFaculty, useAccountContext } from "./AccountContext";

export default function FacultyOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const { currentUser, loaded } = useAccountContext();
  if (!loaded) return null;
  return <>{isFaculty(currentUser) ? children : fallback}</>;
}
