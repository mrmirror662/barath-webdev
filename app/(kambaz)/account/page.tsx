"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext } from "./AccountContext";

export default function AccountPage() {
  const { currentUser, loaded } = useAccountContext();
  const router = useRouter();
  useEffect(() => {
    if (!loaded) return;
    router.replace(currentUser ? "/account/profile" : "/account/signin");
  }, [loaded, currentUser, router]);
  return null;
}
