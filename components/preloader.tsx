"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 550);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={"pre" + (done ? " done" : "")} aria-hidden>
      <span className="mark">ST</span>
    </div>
  );
}
