"use client";

import { type PropsWithChildren, useEffect, useRef, useState } from "react";

type Variant = "default" | "scale" | "blur";

type Props = PropsWithChildren<{
  className?: string;
  delay?: number;      // ms
  variant?: Variant;
  threshold?: number;
}>;

const variantClass: Record<Variant, string> = {
  default: "reveal",
  scale: "reveal--scale",
  blur: "reveal--blur",
};

export function Reveal({
  className,
  children,
  delay = 0,
  variant = "default",
  threshold = 0.15,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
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
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const base = variantClass[variant];

  return (
    <div
      ref={ref}
      className={`${base}${visible ? " in-view" : ""}${className ? ` ${className}` : ""}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
