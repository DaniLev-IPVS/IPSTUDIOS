"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// "Enter →" pill on the cover. One click fades the cover out and opens the site at /main.

export default function Gate() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    router.prefetch("/main");
    return () => document.documentElement.classList.remove("gate-leaving");
  }, [router]);

  const go = () => {
    if (leaving) return;
    setLeaving(true);
    document.documentElement.classList.add("gate-leaving");
    setTimeout(() => router.push("/main"), 650);
  };

  return (
    <div className="gate-wrap">
      <div className={`gate ${leaving ? "is-leaving" : ""}`}>
        <button type="button" className="gate-go" onClick={go}>
          <span className="gate-go-label">Enter</span>
          <Arrow />
        </button>
      </div>
    </div>
  );
}

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h9.5M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
