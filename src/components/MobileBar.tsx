"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Phone-only bar fixed to the bottom of the screen. It slides in once the
 * hero buttons (the element with id `watchId`) have scrolled out of view,
 * so the same two buttons are never on screen twice.
 */
export default function MobileBar({ watchId, children }: { watchId: string; children: ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [watchId]);

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={`glass-strong fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 rounded-t-3xl px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      {children}
    </div>
  );
}
