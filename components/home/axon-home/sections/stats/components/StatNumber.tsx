"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const COUNT_DURATION_S = 1.25;

export function StatNumber({
  value,
  suffix = "",
  active,
}: {
  value: number;
  suffix?: string;
  active: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active || reduceMotion) return;

    const controls = animate(0, value, {
      duration: COUNT_DURATION_S,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (next) => setDisplay(Math.round(next)),
    });

    return () => controls.stop();
  }, [active, reduceMotion, value]);

  const shown = reduceMotion ? value : display;

  return (
    <span>
      {shown}
      {suffix}
    </span>
  );
}
