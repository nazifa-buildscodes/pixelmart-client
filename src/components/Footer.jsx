import Link from "next/link";
import Logo from "./Logo";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400 sm:text-sm">
              Digital marketplace for templates, UI kits, source code, illustrations, and e-books.
            </p>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Marketplace</h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-400 sm:text-sm">
              <li><Link href="/explore" className="hover:text-white">Explore</Link></li>
              <li><Link href="/become-seller" className="hover:text-white">Become a Seller</Link></li>
              <li><Link href="/compare" className="hover:text-white">Compare</Link></li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Legal</h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-400 sm:text-sm">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Connect</h3>
            <div className="mt-3 space-y-2 text-xs text-slate-400 sm:text-sm">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                <a href="mailto:support@pixelmart.dev" className="truncate hover:text-white">support@pixelmart.dev</a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                <a href="tel:+8801700000000" className="hover:text-white">+880 1700-000000</a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                Dhaka, Bangladesh
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-5 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PixelMart. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-white">X</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
