"use client";
import { useMemo } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";

export default function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;

  const convex = useMemo(() => {
    if (!url) return null;
    return new ConvexReactClient(url);
  }, [url]);

  if (!convex) {
    return (
      <div style={{ padding: 24, color: "#fff", maxWidth: 720, margin: "48px auto", fontFamily: "sans-serif" }}>
        <h3 style={{ color: "#ffcc00" }}>Convex client not configured</h3>
        <p>Set <code>NEXT_PUBLIC_CONVEX_URL</code> or run <code>npx convex dev</code> to generate the client URL.</p>
      </div>
    );
  }

  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}
