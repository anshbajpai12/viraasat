export default function Footer() {
  return (
    <footer className="mt-24 border-t" style={{ borderColor: "var(--line)" }}>
      <div className="max-w-6xl mx-auto px-6 py-10 text-sm flex flex-col md:flex-row justify-between gap-4 opacity-80">
        <p>© {new Date().getFullYear()} Viraasat. Handcrafted heritage, delivered.</p>
        <p style={{ fontFamily: "var(--font-mono)" }}>Made with artisans across India</p>
      </div>
    </footer>
  );
}
