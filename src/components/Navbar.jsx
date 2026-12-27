"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSession, signOut } from "@/lib/auth-client";
import { useApp } from "@/context/AppContext";
import Logo from "./Logo";
import { Menu, X, LayoutDashboard, LogOut, Sun, Moon, ShoppingCart, Heart, GitCompare } from "lucide-react";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const { dark, toggleTheme, cart, compare, wishlistIds } = useApp();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const role = session?.user?.role || "buyer";
  const dashboardPath = `/dashboard/${role}`;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const drawer = mounted ? (
    <div
      className={`fixed inset-0 z-[999] transition-opacity duration-300 lg:hidden ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Solid dark backdrop */}
      <div
        onClick={() => setOpen(false)}
        className="fixed inset-0 bg-black/75"
      />

      {/* Solid opaque drawer panel */}
      <aside
        className={`fixed inset-y-0 left-0 flex h-full w-[80vw] max-w-xs flex-col justify-between border-r border-slate-800 bg-[#070612] p-5 text-slate-100 shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-5 flex flex-col gap-1.5 text-sm font-medium">
            <Link href="/" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-slate-800/80">Home</Link>
            <Link href="/explore" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-slate-800/80">Explore Products</Link>
            <Link href="/become-seller" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-slate-800/80">Become a Seller</Link>
            <Link href="/about" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-slate-800/80">About</Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-slate-800/80">Contact</Link>

            <div className="my-3 grid grid-cols-3 gap-2 border-t border-slate-800 pt-3 text-center text-xs">
              <Link href="/wishlist" onClick={() => setOpen(false)} className="rounded-xl border border-slate-800 bg-slate-900 py-2 hover:border-indigo-500">
                Saved ({wishlistIds.length})
              </Link>
              <Link href="/compare" onClick={() => setOpen(false)} className="rounded-xl border border-slate-800 bg-slate-900 py-2 hover:border-indigo-500">
                Compare ({compare.length})
              </Link>
              <Link href="/checkout" onClick={() => setOpen(false)} className="rounded-xl border border-slate-800 bg-slate-900 py-2 hover:border-indigo-500">
                Cart ({cart.length})
              </Link>
            </div>
          </nav>
        </div>

        <div className="border-t border-slate-800 pt-4 text-sm">
          {session?.user ? (
            <div className="flex flex-col gap-2">
              <Link href={dashboardPath} onClick={() => setOpen(false)} className="rounded-xl bg-indigo-600 px-4 py-2.5 text-center font-semibold text-white">
                Dashboard
              </Link>
              <button
                type="button"
                onClick={() => { setOpen(false); signOut(); }}
                className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-rose-400 hover:bg-slate-800"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Link href="/login" onClick={() => setOpen(false)} className="rounded-xl border border-slate-800 bg-slate-900 py-2.5 text-center font-medium">
                Login
              </Link>
              <Link href="/register" onClick={() => setOpen(false)} className="rounded-xl bg-indigo-600 py-2.5 text-center font-semibold text-white">
                Register
              </Link>
            </div>
          )}
        </div>
      </aside>
    </div>
  ) : null;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 lg:flex">
            <Link href="/" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
            <Link href="/explore" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">Explore Products</Link>
            <Link href="/become-seller" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">Become a Seller</Link>
            <Link href="/about" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">About</Link>
            <Link href="/contact" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">Contact</Link>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link href="/compare" title="Compare" className="relative rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800">
              <GitCompare className="h-4 w-4" />
              {compare.length > 0 && <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white">{compare.length}</span>}
            </Link>

            <Link href="/wishlist" title="Wishlist" className="relative rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800">
              <Heart className="h-4 w-4" />
              {wishlistIds.length > 0 && <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{wishlistIds.length}</span>}
            </Link>

            <Link href="/checkout" title="Cart" className="relative rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800">
              <ShoppingCart className="h-4 w-4" />
              {cart.length > 0 && <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">{cart.length}</span>}
            </Link>

            {isPending ? (
              <div className="h-9 w-28 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
            ) : session?.user ? (
              <>
                <Link
                  href={dashboardPath}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                  Login
                </Link>
                <Link href="/register" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                  Register
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className="rounded-lg p-2 text-slate-600 dark:text-slate-300">
              {dark ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 text-slate-600 dark:text-slate-300">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {mounted && createPortal(drawer, document.body)}
    </>
  );
}
