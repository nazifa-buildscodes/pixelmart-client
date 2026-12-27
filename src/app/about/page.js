"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { apiFetch } from "@/lib/api";

const MILESTONES = [
  {
    step: "01",
    year: "Foundation",
    title: "Built for creators who ship real craft",
    copy: "Most marketplaces bury independent developers and designers under heavy commissions and opaque payouts. PixelMart started with one rule: keep the economics honest.",
  },
  {
    step: "02",
    year: "Curation",
    title: "Quality over catalog noise",
    copy: "Every template, UI kit, and codebase goes through review before buyers ever see it—so trust is earned at the storefront, not bolted on afterward.",
  },
  {
    step: "03",
    year: "Ownership",
    title: "A studio-grade home for digital goods",
    copy: "From Dhaka to global teams, sellers get transparent earnings, instant delivery, and direct buyer conversations without losing their brand voice.",
  },
];

const MANIFESTO = {
  creators: {
    eyebrow: "Creator Thesis",
    quote: "Your code and craft shouldn’t surrender a third of its value just to be discoverable.",
    points: [
      "90% revenue share on every completed sale",
      "Verified seller identity & approval clarity",
      "Clean ledger for gross sales, fees, and payouts",
    ],
  },
  buyers: {
    eyebrow: "Buyer Thesis",
    quote: "Good software starts with foundations you don’t have to untangle on day one.",
    points: [
      "Admin-checked assets with clear documentation",
      "Instant library access after checkout",
      "Direct communication with the people who built it",
    ],
  },
  platform: {
    eyebrow: "Architecture",
    quote: "Quiet infrastructure makes room for loud creativity.",
    points: [
      "Role-aware workspaces for buyers, sellers, and admins",
      "Fast delivery without cluttered ad banners",
      "Built for long-term independent studios",
    ],
  },
};

const FAQS = [
  {
    q: "Why 90/10 instead of a traditional marketplace split?",
    a: "A 10% platform share covers infrastructure, payment rails, and moderation while letting independent creators retain the overwhelming majority of their work.",
  },
  {
    q: "How are assets verified before listing?",
    a: "Submissions are checked for completeness, originality, and basic usability so buyers aren’t guessing whether a kit or template actually works.",
  },
  {
    q: "Can one account grow with my studio?",
    a: "Yes. Role-based dashboards separate buying, selling, and administration cleanly so your workflow stays organized as you scale.",
  },
];

export default function AboutPage() {
  const [perspective, setPerspective] = useState("creators");
  const [salePrice, setSalePrice] = useState(49);
  const [openFaq, setOpenFaq] = useState(0);
  const [catalogCount, setCatalogCount] = useState(null);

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
        if (list.length > 0) setCatalogCount(list.length);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const creatorTake = (salePrice * 0.9).toFixed(2);
  const platformFee = (salePrice * 0.1).toFixed(2);
  const currentThesis = MANIFESTO[perspective];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#0c0c0f] dark:text-stone-100">
      {/* Editorial Header */}
      <header className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 lg:pt-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-300/80 pb-5 text-xs uppercase tracking-[0.22em] text-stone-500 dark:border-stone-800 dark:text-stone-400">
          <span>PixelMart Journal</span>
          <span>{catalogCount ? `${catalogCount} Curated Assets Live` : "90 / 10 Studio Model"}</span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              An independent house for{" "}
              <span className="italic text-amber-700 dark:text-amber-400">
                digital craft
              </span>{" "}
              that respects its makers.
            </h1>
          </div>
          <div className="space-y-5 lg:col-span-4">
            <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              PixelMart connects developers, designers, and writers from Dhaka to the
              world—pairing quiet curation with a transparent 90/10 split.
            </p>
            <div className="flex flex-wrap gap-5 text-sm font-medium">
              <Link
                href="/explore"
                className="inline-flex items-center gap-1 border-b border-stone-900 pb-0.5 transition hover:text-amber-700 hover:border-amber-700 dark:border-stone-100 dark:hover:text-amber-400 dark:hover:border-amber-400"
              >
                Explore catalog <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/become-seller"
                className="inline-flex items-center gap-1 text-stone-500 transition hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
              >
                Apply as seller
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Split Ledger + Narrative */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-t border-stone-300/80 pt-12 dark:border-stone-800 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {MILESTONES.map((m) => (
              <div
                key={m.step}
                className="grid grid-cols-1 gap-3 border-b border-stone-200/90 pb-8 dark:border-stone-800/80 sm:grid-cols-12"
              >
                <div className="text-xs tracking-[0.2em] text-amber-700 dark:text-amber-400 sm:col-span-3">
                  {m.step} · {m.year}
                </div>
                <div className="sm:col-span-9">
                  <h2 className="font-serif text-2xl font-normal">{m.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {m.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Live Revenue Simulator (Classy Ledger Card) */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-none border border-stone-300 bg-white p-7 dark:border-stone-800 dark:bg-[#131318]">
              <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
                Interactive Split Ledger
              </p>
              <h3 className="mt-2 font-serif text-2xl">See the 90/10 math</h3>

              <div className="mt-6">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-stone-500 dark:text-stone-400">Asset Price</span>
                  <span className="font-mono text-xl font-medium">${salePrice}</span>
                </div>
                <input
                  type="range"
                  min={9}
                  max={299}
                  value={salePrice}
                  onChange={(e) => setSalePrice(Number(e.target.value))}
                  aria-label="Asset price simulator"
                  className="mt-3 w-full accent-amber-700 dark:accent-amber-400"
                />
              </div>

              <div className="mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm dark:border-stone-800">
                <div className="flex items-center justify-between">
                  <span className="text-stone-600 dark:text-stone-300">Creator payout (90%)</span>
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    ${creatorTake}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-500 dark:text-stone-400">Platform share (10%)</span>
                  <span className="font-mono text-stone-500 dark:text-stone-400">
                    ${platformFee}
                  </span>
                </div>
              </div>

              <div className="mt-6 h-1.5 w-full overflow-hidden bg-stone-200 dark:bg-stone-800">
                <div className="h-full w-[90%] bg-amber-700 dark:bg-amber-400" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Perspective Switcher */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="border-t border-stone-300/80 pt-12 dark:border-stone-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
              {currentThesis.eyebrow}
            </span>
            <div className="flex gap-6 text-sm">
              {[
                { id: "creators", label: "Creators" },
                { id: "buyers", label: "Buyers" },
                { id: "platform", label: "Platform" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPerspective(tab.id)}
                  className={`pb-1 transition ${
                    perspective === tab.id
                      ? "border-b border-amber-700 font-medium text-amber-800 dark:border-amber-400 dark:text-amber-300"
                      : "text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <blockquote className="mt-8 max-w-3xl font-serif text-3xl leading-snug sm:text-4xl">
            “{currentThesis.quote}”
          </blockquote>

          <ul className="mt-8 grid grid-cols-1 gap-4 text-sm text-stone-600 dark:text-stone-400 sm:grid-cols-3">
            {currentThesis.points.map((pt) => (
              <li
                key={pt}
                className="border-l border-amber-700/60 pl-4 dark:border-amber-400/50"
              >
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Minimalist FAQ + Closing Line */}
      <section className="mx-auto max-w-4xl px-5 pb-24 pt-6 sm:px-8">
        <div className="divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
          {FAQS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left font-serif text-xl"
                >
                  <span>{item.q}</span>
                  {open ? (
                    <Minus className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-stone-400" />
                  )}
                </button>
                {open && (
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-serif text-2xl italic text-stone-700 dark:text-stone-300">
            Have a question or partnership note?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 border border-stone-900 px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition hover:bg-stone-900 hover:text-white dark:border-stone-200 dark:hover:bg-stone-100 dark:hover:text-stone-950"
          >
            Write to us <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
