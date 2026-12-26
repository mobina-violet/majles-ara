"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, Gem, MapPin, Users } from "lucide-react";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.max(0, Math.min((now - start) / 1500, 1));
        setValue(Math.round(progress * to));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return (
    <span ref={ref} dir="ltr">
      +{value}
    </span>
  );
}

const stats = [
  { icon: Calendar, title: <Counter to={10} />, text: "سال تجربه", border: "" },
  { icon: Gem, title: "پذیرایی VIP", text: "تخصصی", border: "border-r border-b" },
  { icon: Users, title: <Counter to={500} />, text: "مراسم برگزار شده", border: "border-t" },
  { icon: MapPin, title: "پوشش گسترده", text: "در سراسر ایران", border: "" },
];

export default function Stats() {
  return (
    <section className="relative z-10 -mt-[75px] px-10 lg:-mt-[50px] lg:px-4">
      <ul className="mx-auto grid max-w-[1216px] grid-cols-2 rounded-xl border border-stone-300 bg-white p-4 shadow-md lg:grid-cols-4 lg:px-0 lg:py-5">
        {stats.map(({ icon: Icon, title, text, border }) => (
          <li
            key={text}
            className={`flex flex-col items-center justify-center gap-3 border-brand py-4 lg:flex-row lg:gap-4 lg:border-0 lg:border-l lg:py-0 lg:last:border-l-0 ${border}`}
          >
            <Icon className="shrink-0 text-gold" size={28} />
            <div className="text-center">
              <div className="text-lg font-black">{title}</div>
              <div className="text-sm text-stone-600">{text}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}