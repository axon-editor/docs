"use client";

import { useEffect, useState } from "react";
import { HERO_MESSAGES } from "../model/heroMessages";

const ROTATION_MS = 4200;

/**
 * Drives the rotating hero line. The interval is skipped entirely when the user
 * asks for reduced motion so the first message stays static instead of swapping
 * behind an opacity transition they disabled.
 */
export function useHeroMessages(reduceMotion: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % HERO_MESSAGES.length);
    }, ROTATION_MS);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return { index, message: HERO_MESSAGES[index] };
}
