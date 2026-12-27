"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Code2,
  CreditCard,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

const FAQS = [
  {
    q: "How does the 90/10 revenue share work?",
    a: "When you sell a digital asset on PixelMart, you keep 90% of every sale. The remaining 10% covers platform hosting, secure checkout, payment processing, and marketplace promotion.",
  },
  {
    q: "What kind of digital assets can I sell?",
    a: "You can upload admin-verified website templates, Next.js & MERN source code, Figma UI kits, 3D illustrations, pitch decks, and technical e-books.",
  },
  {
    q: "How long does product approval take?",
    a: "Our admin team reviews every submission for quality, originality, and security. Most assets are reviewed within 24–48 hours.",
  },
  {
    q: "Are purchases instant and secure?",
    a: "Yes. As soon as checkout completes, buyers get instant access to download their files directly from the Buyer Dashboard.",
  },
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("creators");
  const [openFaq, setOpenFaq] = useState(0);
  const [stats, setStats] = useState({
    products: "120+",
    creators: "40+",
    loading: true,
  });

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

        if (list.length > 0) {
          const uniqueSellers = new Set(
            list.map((p) => p?.seller?._id || p?.sellerId || p?.seller).filter(Boolean)
          );
          setStats({
            products: `${list.length}+`,
            creators: uniqueSellers.size > 0 ? `${uniqueSellers.size}+` : "15+",
            loading: false,
          });
        } else {
          setStats((prev) => ({ ...prev, loading: false }));
        }
      })
      .catch(() => {
        if (active) setStats((prev) => ({ ...prev, loading: false }));
      });

    return () => {
      active = false;
    };
  }, []);

  const benefits =
    activeTab === "creators"
      ? [
          {
            icon: TrendingUp,
            title: "Keep 90% of Every Sale",
            desc: "Industry-leading transparent 90/10 split so independent creators earn what they deserve.",
          },
          {
            icon: BadgeCheck,
            title: "Verified Seller Badges",
            desc: "Stand out in the marketplace with admin-verified badges that build instant buyer trust.",
          },
          {
            icon: Zap,
            title: "Real-Time Analytics",
            desc: "Track product approvals, gross sales, net earnings, and buyer messages in one dashboard.",
          },
        ]
      : [
          {
            icon: ShieldCheck,
            title: "Admin-Verified Quality",
            desc: "Every template, UI kit, and codebase is reviewed before going live on PixelMart.",
          },
          {
            icon: CreditCard,
            title: "Instant Checkout & Download",
            desc: "Pay smoothly and access your purchased assets immediately inside your Buyer Dashboard.",
          },
          {
            icon: Code2,
            title: "Production-Ready Assets",
            desc: "Save weeks of development time with clean Next.js, MERN, Figma, and PDF resources.",
          },
        ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Multi-Vendor Digital Marketplace
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              About{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                PixelMart
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              PixelMart empowers independent developers, UI designers, and writers
              across Bangladesh and globally to sell high-quality digital assets with a
              transparent 90/10 revenue share and instant checkout.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
              >
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/become-seller"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Become a Seller (90% Share)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Stats Strip */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Revenue Share", value: "90%", sub: "Goes straight to creators", icon: TrendingUp },
            { label: "Digital Assets", value: stats.products, sub: "Verified templates & kits", icon: Layers },
            { label: "Active Creators", value: stats.creators, sub: "Developers & designers", icon: Users },
            { label: "Global Reach", value: "24/7", sub: "Instant digital delivery", icon: Globe2 },
          ].map(({ label, value, sub, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-500/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">
                {value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                {label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Creators vs Buyers Tabs */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Built for Both Sides
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Switch tabs to see how PixelMart helps creators and buyers ship faster.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setActiveTab("creators")}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                activeTab === "creators"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              For Creators
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("buyers")}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                activeTab === "buyers"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              For Buyers
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Quick answers about selling, buying, and payments on PixelMart.
          </p>
        </div>
        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 dark:text-white sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? "rotate-180 text-indigo-500" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Ready to launch or discover your next digital asset?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-indigo-100 sm:text-base">
            Join independent creators across Bangladesh and worldwide building on PixelMart.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/explore"
              className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
            >
              Browse Marketplace
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
