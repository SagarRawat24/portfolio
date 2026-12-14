"use client";

import { useEffect } from "react";
import { snowGlobe } from "snowdust";

export default function Snowfall() {
  useEffect(() => {
    const root = document.documentElement;
    const color = () => root.classList.contains("dark") ? "#ffffff" : "#64748b";
    const globe = snowGlobe({ count: 55, color: color(), size: [4, 12], speed: 0.65, pileUp: false });
    const observer = new MutationObserver(() => globe.update({ color: color() }));
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
      globe.destroy();
    };
  }, []);

  return null;
}
