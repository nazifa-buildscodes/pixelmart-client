"use client";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import Link from "next/link";
import { Lock, Store, ArrowRight } from "lucide-react";

export default function BecomeSellerPage() {
  const { data: session, isPending } = useSession();
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  useEffect(() => {
    if (!session?.user) {
      setProfile(null);
      return;
    }
    setLoadingProfile(true);
    apiFetch("/api/users/me")
      .then((r) => setProfile(r.data))
      .catch(() => {})
      .finally(() => setLoadingProfile(false));
  }, [session]);

  if (isPending || loadingProfile) {
    return <div className="p-16 text-center text-sm text-slate-500">Checking account role...</div>;
  }

  if (!session?.user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-500">
          <Store className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-3xl font-extrabold">Become a PixelMart Seller</h1>
        <p className="mt-2 text-sm text-slate-500">
          Account roles are locked upon creation. To sell digital assets and keep 90% earnings, register a Seller account.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Register as Seller <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login?redirect=/become-seller"
            className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  const role = profile?.role || session.user.role || "buyer";

  if (role === "seller" || role === "admin") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
            <Store className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold">Role Locked: {role.toUpperCase()}</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Your account is already locked as <span className="font-semibold uppercase">{role}</span>. No application is needed.
          </p>
          <Link
            href={role === "admin" ? "/dashboard/admin" : "/dashboard/seller"}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Go to Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="rounded-3xl border border-amber-500/30 bg-white p-8 shadow-sm dark:border-amber-500/30 dark:bg-slate-900">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold">Account Role Is Locked as Buyer</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Your account is locked as Buyer. Once created, a Buyer account cannot switch to Seller. To sell assets on PixelMart, register a separate Seller account.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Register a Seller Account <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard/buyer"
            className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Back to Buyer Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
