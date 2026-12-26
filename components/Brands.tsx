"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const logos = Array.from({ length: 23 }, (_, i) => `/brands/brand${i + 1}.png`);
export default function Brands() {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });

  // موقعیت رو همیشه تو نصف اول نگه می‌داره تا حلقه بی‌نهایت بشه
  const moveTo = (position: number) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    el.scrollLeft = ((position % half) + half) % half;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el || drag.current.active) return;
      moveTo(el.scrollLeft);
      const step = el.firstElementChild?.clientWidth ?? 160;
      el.scrollBy({ left: step, behavior: "smooth" });
    }, 3000); // سرعت حرکت خودکار

    return () => clearInterval(timer);
  }, []);

  const stopDrag = () => {
    drag.current.active = false;
  };

  return (
    <section className="bg-white py-10">
      <ul
        ref={trackRef}
        dir="ltr"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return; // لمس خودش اسکرول می‌شه
          drag.current = {
            active: true,
            startX: e.clientX,
            startScroll: e.currentTarget.scrollLeft,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const { active, startX, startScroll } = drag.current;
          if (active) moveTo(startScroll - (e.clientX - startX));
        }}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        className="flex w-full cursor-grab select-none overflow-x-auto [scrollbar-width:none] active:cursor-grabbing">
        {[...logos, ...logos].map((src, i) => (
          <li key={i} className="w-48 shrink-0 px-4">
            <div  className="relative h-32">
              <Image
                src={src}
                alt={`برند ${(i % logos.length) + 1}`}
                fill
                sizes="160px"
                draggable={false}
                className="object-contain"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
