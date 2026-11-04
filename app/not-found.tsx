import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap" style={{ minHeight: "70vh", display: "grid", placeItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(2.5rem,6vw,4rem)", fontWeight: 700, fontFamily: "var(--font-display)" }}>
          Not found
        </h1>
        <p className="mut mt-3 mb-6">Page not found.</p>
        <Link className="btn" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
