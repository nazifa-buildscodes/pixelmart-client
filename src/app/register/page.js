"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUp } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { toast } from "sonner";
import Logo from "@/components/Logo";
import ImageUploadField from "@/components/ImageUploadField";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState("buyer"); // "buyer" | "seller"
  const [form, setForm] = useState({ name: "", email: "", phone: "", image: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^[+]?[0-9\s-]{8,16}$/.test(form.phone.trim())) {
      toast.error("Please enter a valid phone number (e.g., 017XXXXXXXX).");
      return;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(form.password)) {
      toast.error("Password must be at least 6 characters with 1 uppercase and 1 lowercase letter.");
      return;
    }

    setLoading(true);
    try {
      const httpImage = form.image && form.image.startsWith("http") ? form.image : "";
      const { error } = await signUp.email({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
        role,
        image: httpImage || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200",
      });

      if (error) {
        toast.error(error.message || "Registration failed.");
        return;
      }

      // Guarantee browsed photo (data URL), phone number & locked initial role are stored in MongoDB
      try {
        await apiFetch("/api/users/me", {
          method: "PATCH",
          body: JSON.stringify({
            name: form.name.trim(),
            phone: form.phone.trim(),
            role,
            ...(form.image ? { image: form.image } : {}),
          }),
        });
      } catch {}

      toast.success(`Account created as ${role === "seller" ? "Seller" : "Buyer"}! Role is locked.`);
      router.push(role === "seller" ? "/dashboard/seller" : "/dashboard/buyer");
    } catch {
      toast.error("Cannot reach server. Make sure backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo />
          <h1 className="mt-4 text-2xl font-extrabold">Create account</h1>
          <p className="mt-1 text-sm text-slate-500">
            Choose Buyer or Seller. Once created, your account role is locked.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role Selection */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Account Role *</label>
            <div className="mt-1.5 grid grid-cols-2 gap-3">
              {[
                { value: "buyer", title: "Buyer", desc: "Buy assets & licenses" },
                { value: "seller", title: "Seller", desc: "Sell & earn 90% share" },
              ].map((opt) => {
                const active = role === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRole(opt.value)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? "border-indigo-500 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-500/30 dark:bg-indigo-950/60 dark:text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950/50 dark:text-slate-300"
                    }`}
                  >
                    <p className="text-sm font-bold">{opt.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Full Name *</label>
            <input
              type="text"
              required
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Email Address *</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="01XXXXXXXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700"
            />
          </div>

          <ImageUploadField
            label="Profile Photo"
            value={form.image}
            onChange={(val) => setForm({ ...form, image: val })}
            shape="circle"
            maxWidth={320}
          />

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password *</label>
            <input
              type="password"
              required
              placeholder="6+ chars, 1 Uppercase, 1 Lowercase"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700"
            />
          </div>

          <button
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Creating account..." : `Register as ${role === "seller" ? "Seller" : "Buyer"}`}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-indigo-600 dark:text-indigo-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
