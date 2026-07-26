import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-10 fade-up">
        <p className="text-xs tracking-[0.2em] uppercase opacity-60 mb-4" style={{ fontFamily: "var(--font-mono)" }}>
          From artisan hands to your home
        </p>
        <h1
          className="text-5xl md:text-6xl leading-[1.05] max-w-3xl"
          style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
        >
          Every piece carries a craft passed down for generations.
        </h1>
        <p className="mt-6 max-w-xl text-lg opacity-80">
          Viraasat connects you directly with Indian artisans — with AI-written stories
          behind every piece, so you know exactly what you're bringing home.
        </p>
        <div className="mt-8 flex gap-4">
          <Link href="/products" className="px-6 py-3 rounded-full text-sm" style={{ background: "var(--ink)", color: "var(--paper)" }}>
            Explore the marketplace
          </Link>
          <Link href="/artisan/dashboard" className="px-6 py-3 rounded-full text-sm border" style={{ borderColor: "var(--ink)" }}>
            Sell your craft
          </Link>
        </div>
      </section>

      <div className="block-print-border" />

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl mb-8" style={{ fontFamily: "var(--font-display)" }}>Browse by craft</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "Pottery & Terracotta",
            "Handloom Textiles",
            "Block Printing",
            "Wood Carving",
            "Metal Craft",
            "Jewellery",
            "Paintings & Art",
          ].map((name) => (
            <Link
              key={name}
              href="/products"
              className="p-5 rounded-lg border text-sm hover:-translate-y-0.5 transition-transform"
              style={{ borderColor: "var(--line)", background: "var(--paper-dim)" }}
            >
              {name}
            </Link>
          ))}
        </div>
      </section>

      {/* AI callout */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="rounded-xl p-8 md:p-12" style={{ background: "var(--indigo)", color: "var(--paper)" }}>
          <p className="text-xs tracking-[0.2em] uppercase opacity-70 mb-3" style={{ fontFamily: "var(--font-mono)" }}>
            AI, in service of the craft
          </p>
          <h2 className="text-3xl max-w-lg" style={{ fontFamily: "var(--font-display)" }}>
            Ask the Viraasat assistant about any piece's origin, materials, or technique.
          </h2>
          <p className="mt-4 max-w-lg opacity-80 text-sm">
            Every listing includes an AI-generated cultural story and a quality check —
            so authenticity isn't just a promise, it's a process.
          </p>
        </div>
      </section>
    </main>
  );
}
