"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Code2,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

const PILLARS = [
  {
    code: "01",
    title: "Creator-First 90/10 Economics",
    copy: "Keep 90% of every completed sale with a transparent 10% platform fee—no hidden cuts or surprise deductions.",
    tag: "Payouts",
  },
  {
    code: "02",
    title: "Curated & Admin-Verified",
    copy: "Every UI kit, Next.js starter, and digital asset goes through review so buyers trust what they install.",
    tag: "Quality",
  },
  {
    code: "03",
    title: "Unified Role Workspaces",
    copy: "Dedicated Buyer, Seller, and Admin dashboards keep orders, payouts, verifications, and support organized.",
    tag: "Architecture",
  },
];

const MODES = {
  creators: {
    label: "Creators",
    headline: "Ship once, earn 90% on every release.",
    desc: "Upload templates, codebases, and design systems with real-time sales visibility and verified badges.",
    items: [
      { icon: TrendingUp, text: "90% net share on every sale" },
      { icon: BadgeCheck, text: "Verified seller badge & trust" },
      { icon: Code2, text: "Direct buyer chat & analytics" },
    ],
  },
  buyers: {
    label: "Buyers",
    headline: "Production assets without guesswork.",
    desc: "Skip weeks of boilerplate with reviewed digital products and instant library access after checkout.",
    items: [
      { icon: ShieldCheck, text: "Admin-checked listings" },
      { icon: Layers, text: "Instant post-purchase access" },
      { icon: Users, text: "Transparent reviews & support" },
    ],
  },
};

const FAQS = [
  {
    q: "How does the 90/10 revenue share work on PixelMart?",
    a: "Creators retain 90% of each sale, while 10% covers hosting, checkout infrastructure, moderation, and marketplace growth.",
  },
  {
    q: "Can I switch between buying and selling?",
    a: "Yes. Role-based routing directs you to the right dashboard automatically, and seller verification unlocks full studio tools.",
  },
  {
    q: "How are products approved before going live?",
    a: "Submissions are reviewed for originality, file readiness, and basic quality before appearing in the public catalog.",
  },
];

function formatBdt(amount) {
  return `৳${Number(amount).toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export default function AboutPage() {
  const [mode, setMode] = useState("creators");
  const [price, setPrice] = useState(2500);
  const [openFaq, setOpenFaq] = useState(0);
  const [productCount, setProductCount] = useState(null);

  useEffect(() => {
    let active = true;
    apiFetch("/api/products", { cache: "no-store" })
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.products)
          ? res.products
          : [];
        if (list.length > 0) setProductCount(list.length);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const creatorShare = (price * 0.9).toFixed(0);
  const platformShare = (price * 0.1).toFixed(0);
  const activeMode = MODES[mode];

  return (
    <div className="relative overflow-hidden">
      <style jsx>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-14px) scale(1.03); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .pm-aura { animation: floatSlow 9s ease-in-out infinite; }
        .pm-fade-up { animation: fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      <div className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/25 via-violet-500/20 to-fuchsia-500/15 blur-3xl pm-aura" />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Hero + Live BDT Payout Simulator */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 pm-fade-up">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-violet-500 dark:text-violet-300" />
              {productCount ? `${productCount} Live Assets in Catalog` : "Digital Marketplace · 90/10 Model"}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.3rem] lg:leading-[1.1]">
              About PixelMart —{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-300">
                built for creators
              </span>
              .
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              PixelMart helps developers, UI designers, and writers sell digital
              assets with a transparent 90/10 split, verified listings, and role-based
              dashboards.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="rounded-lg border border-slate-200 bg-white/70 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/70">
                90% Seller Payout
              </span>
              <span className="rounded-lg border border-slate-200 bg-white/70 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/70">
                Admin-Reviewed Files
              </span>
              <span className="rounded-lg border border-slate-200 bg-white/70 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/70">
                Instant Access
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110"
              >
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/become-seller"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-indigo-400 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-indigo-500"
              >
                Become a Seller
              </Link>
            </div>
          </div>

          {/* Live Payout Simulator (BDT) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-indigo-500/25 bg-slate-900/90 p-6 text-white shadow-2xl shadow-indigo-950/40 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                  Live Payout Simulator
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  90% Creator
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Slide to preview net earnings after the 10% platform fee.
              </p>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-sm text-slate-400">Asset Price</span>
                <span className="text-3xl font-extrabold tabular-nums">
                  {formatBdt(price)}
                </span>
              </div>

              <input
                type="range"
                min={500}
                max={25000}
                step={250}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                aria-label="Simulate asset price in BDT"
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-indigo-500"
              />

              <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 transition-all duration-300"
                  style={{ width: "90%" }}
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <p className="text-xs text-slate-400">You Keep</p>
                  <p className="mt-1 text-xl font-bold text-emerald-300 tabular-nums">
                    {formatBdt(creatorShare)}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <p className="text-xs text-slate-400">Platform Fee</p>
                  <p className="mt-1 text-xl font-bold text-slate-200 tabular-nums">
                    {formatBdt(platformShare)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Pillars */}
        <section className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="group relative rounded-2xl border border-slate-200/80 bg-white/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex items-center justify-between text-xs font-bold tracking-widest text-indigo-500 dark:text-indigo-400">
                <span>{pillar.code}</span>
                <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-[11px]">
                  {pillar.tag}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pillar.copy}
              </p>
            </div>
          ))}
        </section>

        {/* Interactive Mode Switcher */}
        <section className="mt-16 rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-slate-900 via-[#12162b] to-indigo-950/80 p-7 text-white sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                How It Works
              </p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {activeMode.headline}
              </h2>
            </div>

            <div className="inline-flex rounded-xl border border-white/15 bg-slate-950/60 p-1">
              {Object.entries(MODES).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    mode === key
                      ? "bg-indigo-600 text-white shadow"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {val.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {activeMode.desc}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {activeMode.items.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-medium text-slate-100"
              >
                <Icon className="h-4 w-4 shrink-0 text-indigo-300" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ + Contact Strip */}
        <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Questions, answered.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Need custom enterprise licensing, partnership terms, or help with seller
              verification?
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-500"
            >
              Talk to Our Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 dark:text-white sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-indigo-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200/70 px-5 py-3.5 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
