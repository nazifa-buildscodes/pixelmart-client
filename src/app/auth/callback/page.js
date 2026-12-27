"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

function getDashboardByRole(role) {
  const normalized = (role || "buyer").toLowerCase();
  if (normalized === "seller") return "/dashboard/seller";
  if (normalized === "admin") return "/dashboard/admin";
  return "/dashboard/buyer";
}

function getSafeRedirect(redirect, role) {
  if (!redirect || !redirect.startsWith("/") || redirect.startsWith("//")) {
    return getDashboardByRole(role);
  }

  if (redirect.startsWith("/dashboard/")) {
    const canAccessDashboard =
      role === "admin" || redirect.startsWith(`/dashboard/${role}`);
    return canAccessDashboard ? redirect : getDashboardByRole(role);
  }

  return redirect;
}

function CallbackHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    let active = true;

    (async () => {
      let role = null;
      let hasUser = false;

      try {
        const sessionRes = await getSession();
        const sessionUser = sessionRes?.data?.user;
        if (sessionUser) {
          hasUser = true;
          role = sessionUser.role || null;
        }
      } catch {
        // Ignore and try /api/users/me below.
      }

      try {
        const me = await apiFetch("/api/users/me", { cache: "no-store" });
        if (me?.data) {
          hasUser = true;
          role = me.data.role || role;
        }
      } catch {
        // Fall back to session role if /api/users/me fails.
      }

      if (!active) return;

      if (!hasUser) {
        router.replace("/login");
        return;
      }

      const target = getSafeRedirect(
        searchParams.get("redirect"),
        (role || "buyer").toLowerCase()
      );
      router.replace(target);
      router.refresh();
    })();

    return () => {
      active = false;
    };
  }, [router, searchParams]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      <p className="text-sm text-slate-500">Completing Google sign-in...</p>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        </div>
      }
    >
      <CallbackHandler />
    </Suspense>
  );
}
