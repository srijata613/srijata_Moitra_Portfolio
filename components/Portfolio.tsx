"use client";

import { useEffect, useRef } from "react";
import { MARKUP } from "@/lib/markup";
import { initPortfolio } from "@/lib/portfolio";

export default function Portfolio() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    // Fresh markup on every mount, so React Strict Mode's double effect never stacks listeners.
    el.innerHTML = MARKUP;
    const dispose = initPortfolio();
    return () => {
      dispose();
      el.innerHTML = "";
    };
  }, []);

  return <div ref={host} style={{ height: "100%" }} />;
}