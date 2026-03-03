"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Observe element and toggle .in-view on the line */
  className?: string;
};

export function TransitionDivider({ className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`divider${className ? ` ${className}` : ""}`} aria-hidden="true">
      <div className={`divider-line${visible ? " in-view" : ""}`} />
    </div>
  );
}
