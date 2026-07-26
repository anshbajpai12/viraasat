"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });
  const [error, setError] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/api/auth/register", form);
      window.localStorage.setItem("viraasat_token", data.access_token);
      router.push(form.role === "artisan" ? "/artisan/dashboard" : "/products");
    } catch {
      setError("Could not create account — email may already be in use.");
    }
  }

  return (
    <main className="max-w-sm mx-auto px-6 py-16">
      <h1 className="text-3xl mb-8" style={{ fontFamily: "var(--font-display)" }}>Create account</h1>
      <form onSubmit={submit} className="space-y-4">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name"
          className="w-full border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }} required />
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" placeholder="Email"
          className="w-full border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }} required />
        <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} type="password" placeholder="Password"
          className="w-full border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }} required />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="w-full border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }}>
          <option value="buyer">I'm here to buy</option>
          <option value="artisan">I'm an artisan / seller</option>
        </select>
        {error && <p className="text-sm" style={{ color: "var(--madder)" }}>{error}</p>}
        <button type="submit" className="w-full py-3 rounded-full text-sm" style={{ background: "var(--ink)", color: "var(--paper)" }}>
          Create account
        </button>
      </form>
    </main>
  );
}
