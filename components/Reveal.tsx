"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  from?: "right" | "left";
  delay?: number;
  className?: string;
};

export default function Reveal({ children, from = "right", delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );
    {/* خود این div جابه‌جا نمی‌شه تا observer درست کار کنه*/ }
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const hidden =
    from === "right" ? "translate-x-20 opacity-0" : "-translate-x-20 scale-95 opacity-0";

  return (
    <div ref={ref} className={className}>
      <div
        style={{ transitionDelay: `${delay}ms` }}
        className={`transition-[opacity,translate,scale] duration-1000 ease-out motion-reduce:transition-none ${
          visible ? "translate-x-0 scale-100 opacity-100" : hidden
        }`}
      >
        {children}
      </div>
    </div>
  );
}