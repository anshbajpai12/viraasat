"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      window.localStorage.setItem("viraasat_token", data.access_token);
      router.push("/products");
    } catch {
      setError("Incorrect email or password.");
    }
  }

  return (
    <main className="max-w-sm mx-auto px-6 py-16">
      <h1 className="text-3xl mb-8" style={{ fontFamily: "var(--font-display)" }}>Log in</h1>
      <form onSubmit={submit} className="space-y-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email"
          className="w-full border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }} required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password"
          className="w-full border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }} required />
        {error && <p className="text-sm" style={{ color: "var(--madder)" }}>{error}</p>}
        <button type="submit" className="w-full py-3 rounded-full text-sm" style={{ background: "var(--ink)", color: "var(--paper)" }}>
          Log in
        </button>
      </form>
    </main>
  );
}
