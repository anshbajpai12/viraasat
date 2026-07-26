"use client";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { api } from "@/lib/api";

interface Generated {
  title: string;
  description: string;
  cultural_story: string;
  suggested_tags: string[];
  suggested_price_range: string;
}

export default function ArtisanDashboard() {
  const [notes, setNotes] = useState("");
  const [craftType, setCraftType] = useState("");
  const [region, setRegion] = useState("");
  const [result, setResult] = useState<Generated | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/api/ai/generate-listing", {
        raw_notes: notes,
        craft_type: craftType || undefined,
        region: region || undefined,
      });
      setResult(data);
    } catch {
      setError("Couldn't generate a listing — make sure you're logged in as an artisan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl mb-2" style={{ fontFamily: "var(--font-display)" }}>Artisan dashboard</h1>
      <p className="opacity-70 text-sm mb-8">
        Describe your product in your own words — the AI will draft a title, description,
        cultural story, tags, and a suggested price range for you to edit and publish.
      </p>

      <div className="space-y-4">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Hand-thrown clay pot, blue glaze, made in Khurja, takes 3 days to make…"
          rows={4}
          className="w-full border rounded-lg px-4 py-3 text-sm"
          style={{ borderColor: "var(--line)" }}
        />
        <div className="grid grid-cols-2 gap-4">
          <input value={craftType} onChange={(e) => setCraftType(e.target.value)} placeholder="Craft type (e.g. Pottery)"
            className="border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }} />
          <input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Region (e.g. Khurja, UP)"
            className="border rounded-lg px-4 py-2 text-sm" style={{ borderColor: "var(--line)" }} />
        </div>
        <button
          onClick={generate}
          disabled={loading || !notes.trim()}
          className="flex items-center gap-2 px-6 py-3 rounded-full text-sm disabled:opacity-50"
          style={{ background: "var(--madder)", color: "var(--paper)" }}
        >
          <Sparkles size={16} /> {loading ? "Generating…" : "Generate listing with AI"}
        </button>
        {error && <p className="text-sm" style={{ color: "var(--madder)" }}>{error}</p>}
      </div>

      {result && (
        <div className="mt-10 p-6 rounded-lg space-y-3" style={{ background: "var(--paper-dim)" }}>
          <h2 className="text-xl" style={{ fontFamily: "var(--font-display)" }}>{result.title}</h2>
          <p className="text-sm">{result.description}</p>
          <p className="text-sm italic opacity-80">{result.cultural_story}</p>
          <div className="flex flex-wrap gap-2">
            {result.suggested_tags.map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded-full border" style={{ borderColor: "var(--line)" }}>{t}</span>
            ))}
          </div>
          <p className="text-sm" style={{ fontFamily: "var(--font-mono)", color: "var(--brass)" }}>
            Suggested price: {result.suggested_price_range}
          </p>
        </div>
      )}
    </main>
  );
}
