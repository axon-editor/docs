"use client";

import { useEffect } from "react";

export function useDrawerScrollLock(open: boolean) {
  useEffect(() => {
    if (!open) return;

    // The custom mobile drawer is fixed over the page. Locking body overflow
    // prevents the document beneath it from moving while the user navigates,
    // and restoring the exact previous value avoids breaking other overlays.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);
}
