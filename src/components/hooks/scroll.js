"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollAnimation() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;

      // element bottom enters viewport → start animation
      const start = vh;
      // element top leaves viewport → animation end
      const end = -rect.height;

      const value = (start - rect.top) / (start - end);

      const clamped = Math.max(0, Math.min(1, value));

      setProgress(clamped);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return [ref, progress];
}