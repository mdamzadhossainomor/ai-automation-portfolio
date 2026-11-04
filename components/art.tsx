import type { ArtKind } from "@/lib/data";

/**
 * Decorative SVG "screenshot" mockups used inside project tiles.
 * Shape colours come from .art .{s,b,p,q} classes in globals.css.
 */
export default function Art({ kind, hue = 0 }: { kind: ArtKind; hue?: number }) {
  return (
    <svg
      className="art"
      viewBox="0 0 160 100"
      preserveAspectRatio="xMidYMid slice"
      style={{ filter: `hue-rotate(${hue}deg)` }}
      aria-hidden
    >
      <rect className="bgr" width="160" height="100" />
      <rect className="s" width="160" height="14" />
      <circle className="q" cx="8" cy="7" r="2" />
      <circle className="p" cx="15" cy="7" r="2" />
      <circle className="s" cx="22" cy="7" r="2" />

      {kind === "chat" && (
        <>
          <rect className="s" x="8" y="22" width="26" height="70" rx="3" />
          <rect className="b" x="40" y="22" width="34" height="22" rx="3" />
          <rect className="b" x="78" y="22" width="34" height="22" rx="3" />
          <rect className="b" x="116" y="22" width="36" height="22" rx="3" />
          <rect className="p" x="46" y="70" width="8" height="18" />
          <rect className="q" x="60" y="62" width="8" height="26" />
          <rect className="p" x="74" y="54" width="8" height="34" />
          <rect className="q" x="88" y="66" width="8" height="22" />
          <rect className="p" x="102" y="48" width="8" height="40" />
          <rect className="q" x="116" y="58" width="8" height="30" />
        </>
      )}

      {kind === "flow" && (
        <>
          <rect className="s" x="22" y="30" width="80" height="9" rx="4" />
          <rect className="s" x="22" y="46" width="60" height="9" rx="4" />
          <rect className="b" x="22" y="64" width="50" height="5" rx="2" />
          <rect className="p" x="22" y="76" width="34" height="11" rx="5" />
          <circle className="q" cx="122" cy="60" r="22" />
          <circle className="p" cx="132" cy="50" r="9" />
        </>
      )}

      {kind === "sync" && (
        <>
          <rect className="b" x="14" y="24" width="64" height="14" rx="7" />
          <rect className="p" x="82" y="44" width="64" height="14" rx="7" />
          <rect className="b" x="14" y="64" width="50" height="14" rx="7" />
          <rect className="q" x="96" y="82" width="50" height="10" rx="5" />
        </>
      )}
    </svg>
  );
}
