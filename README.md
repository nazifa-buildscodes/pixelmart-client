# PixelMart — Client (Next.js App Router)

Frontend for **PixelMart**, a full-stack multi-vendor digital product marketplace where independent creators publish and sell templates, Figma UI kits, source code, 3D illustrations, e-books, and pitch decks, while buyers discover, compare, pay in **৳ (BDT)**, and receive instant license keys, printable PDF invoices, and update notifications.

## Live Links & Repositories
- **Client (Vercel):** `https://pixelmart-client-ntkp.vercel.app`
- **Server (Render):** `https://pixelmart-server-3d64.onrender.com`
- **Client Repo:** `https://github.com/nazifa-buildscodes/pixelmart-client`
- **Server Repo:** `https://github.com/nazifa-buildscodes/pixelmart-server`

## Demo Credentials & Coupons (After `npm run seed` on Server)
- **Admin:** `nowsin.edu@gmail.com` / `adminme9123!`
- **Seller:** `seller@pixelmart.dev` / `Seller123`
- **Buyer:** `buyer@pixelmart.dev` / `Buyer123`
- **Coupons:** `WELCOME10` (10% off), `PIXEL20` (20% off)

---

## How It Works & Why It Was Built This Way

### 1. First-Party Auth Proxy (Better Auth + Next.js Rewrites)
- **How:** All `/api/*` requests from the browser are sent to the same `vercel.app` origin and proxied to the Render Express server via Next.js `rewrites`.
- **Why:** Prevents cross-domain third-party cookie blocking on Safari/Chrome, keeping sessions persistent across page reloads (`F5`) and protected `/dashboard/*` routes without redirecting logged-in users back to `/login`.

### 2. URL-Synced Discovery, Filtering & Pagination
- **How:** The **Explore Products** page reads and updates search queries, category, price range, rating, file type, sorting, and page numbers directly in URL query parameters (`?search=...&category=...&page=...`).
- **Why:** Makes filtered results shareable, bookmarkable, and resilient to page refreshes while offloading heavy filtering and pagination to the MongoDB backend.

### 3. Role-Based Dashboards & Data Visualization
- **How:** Separate dashboard shells under `/dashboard/buyer`, `/dashboard/seller`, and `/dashboard/admin` consume server-side MongoDB aggregation endpoints.
- **Why:** Ensures each role only sees authorized navigation and data (`buyer` purchases/reviews/licenses, `seller` listings/earnings/verifications/version updates, `admin` moderation/coupons/payments/payout audits).

### 4. Floating AI Assistant & Fast Graceful UX
- **How:** A global `AIAssistantWidget` mounted in `src/app/layout.js` stays accessible on both desktop and mobile while scrolling. It includes **default quick-question chips** alongside free-text input, plus shimmer **Skeleton UI** loaders during requests.
- **Why:** Reduces friction for users who don't know what to type, avoids jarring `Loading...` text, and pairs with backend caching/fallback (`gemini-2.5-flash` → `gemini-2.5-flash-lite` → catalog match) so API demand spikes (`503`) never leave users with a dead screen.

### 5. Smooth Motion & Polished UI
- **How:** Global CSS keyframe animations (`reveal-section`, `hover-lift`, `skeleton`), `scroll-behavior: smooth`, and `IntersectionObserver`-based section reveals (`SectionReveal`) animate sections as users scroll.
- **Why:** Keeps animations lightweight and reliable across long pages without locking tall sections at `opacity: 0`.

---

## Core Pages & Features
- **Public:** Home (Hero Search, Featured, Trending, Recently Added, AI Product Finder, How It Works, Why Choose, Featured Creators, Customer Reviews), Explore Products, Product Details (with Live Preview & Verified Reviews), Become a Seller, About, Contact, Privacy Policy, Terms & Conditions.
- **Auth & Shared:** Login (Email/Password + Google OAuth), Register, Profile, Wishlist (`/wishlist`), Side-by-Side Product Comparison (`/compare` — up to 3 items), Checkout (`/checkout` with coupon validation), Payment Success/Failed/Cancelled, Unauthorized, Not Found.
- **Commerce UX:** BDT (`৳`) currency formatting, Stripe Sandbox checkout, instant license keys, printable PDF invoices, and Light/Dark mode persisted in `localStorage`.

---

## Tech Stack
- **Framework:** Next.js (App Router), React
- **Styling & UI:** Tailwind CSS, Custom CSS Animations & Skeleton Shimmers, Sonner (toasts), Lucide Icons
- **Auth Client:** Better Auth Client (`@/lib/auth-client`)
- **State & Context:** React Context (`AppProvider` for cart, wishlist, compare, theme)

---

## Local Setup

```bash
cd pixelmart-client
npm install
cp .env.example .env.local   # Windows CMD: copy .env.example .env.local
