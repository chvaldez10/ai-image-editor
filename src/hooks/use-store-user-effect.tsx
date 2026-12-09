"use client";

import { useUser } from "@clerk/nextjs";
import { useConvexAuth, useMutation } from "convex/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "../../convex/_generated/api";

export function useStoreUserEffect() {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const { user } = useUser();
  const clerkUserId = user?.id;
  const [setup, setSetup] = useState<{
    clerkUserId: string;
    status: "ready" | "error";
  } | null>(null);
  const storeUser = useMutation(api.users.store);

  useEffect(() => {
    if (!isAuthenticated || !clerkUserId) return;

    let cancelled = false;

    async function createUser(userId: string) {
      try {
        await storeUser();
        if (!cancelled) setSetup({ clerkUserId: userId, status: "ready" });
      } catch {
        if (cancelled) return;

        setSetup({ clerkUserId: userId, status: "error" });
        toast.error("Couldn’t finish setting up your account.");
      }
    }

    void createUser(clerkUserId);
    return () => {
      cancelled = true;
      setSetup(null);
    };
  }, [clerkUserId, isAuthenticated, storeUser]);

  const status = setup?.clerkUserId === clerkUserId ? setup?.status : undefined;
  return {
    isLoading: isLoading || (isAuthenticated && status === undefined),
    isAuthenticated: isAuthenticated && status === "ready",
  };
}
