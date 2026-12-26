"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/Services";

type CardProps = {
  title: string;
  index: number;
  flipped: boolean;
  onFlip: () => void;
};

function ServiceCard({ title, index, flipped, onFlip }: CardProps) {
  const ref = useRef<HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 150}ms` }}
      className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
    >
      <Link
        href="#"
        onClick={(e) => {
          // تو گوشی (بدون hover) لمس اول کارت رو می‌چرخونه، لمس دوم وارد لینک می‌شه
          if (window.matchMedia("(hover: none)").matches && !flipped) {
            e.preventDefault();
            onFlip();
          }
        }}
        className="group block aspect-[315/230] perspective-[1000px]"
      >
        <div
          className={`relative h-full w-full transition-transform duration-700 transform-3d group-hover:-rotate-x-180 group-focus-visible:-rotate-x-180 motion-reduce:transition-none ${
            flipped ? "-rotate-x-180" : ""
          }`}
        >
          {/* روی کارت */}
          <div className="absolute inset-0 overflow-hidden rounded-xl shadow-lg backface-hidden">
            <Image
              src={`/services/services${index + 1}.webp`}
              alt={title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black via-black/30 to-transparent pb-9">
              <h3 className="text-lg font-bold text-white">
                {(index + 1).toLocaleString("fa-IR")}.{title}
              </h3>
            </div>
          </div>

          {/* پشت کارت */}
          <div className="absolute inset-0 overflow-hidden rounded-xl bg-brand text-white shadow-lg backface-hidden rotate-x-180">
            {/* عکس دور کادر */}
            <Image
              src="/services/card-frame.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-fill"
            />

            {/* متن، روی عکس */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
              <p className="text-xl font-black">{title}</p>
              <p className="text-sm font-bold leading-6">
                برای ورود به بخش {title} کلیک کنید.
              </p>
              <span className="rounded-full bg-cream px-7 py-2 text-sm font-bold text-brand">
                کلیک کنید
              </span>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function Services() {
  // شماره‌ی کارتی که الان چرخیده (فقط یکی هم‌زمان)
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  return (
    <section id="services" className="mx-auto max-w-[1366px] px-4 py-16">
      <header className="mb-6 text-center">
        <h2 className="inline-block rounded-2xl border-b-2 border-brand px-4 pb-2 text-3xl font-black shadow-[0_6px_6px_-4px_rgb(0_0_0/0.3)]">
          خدمات مجلس آرا
        </h2>
        <p className="mt-4 text-stone-600">خدماتی برای هر نوع مراسم</p>
      </header>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((title, i) => (
          <ServiceCard
            key={title}
            title={title}
            index={i}
            flipped={flippedCard === i}
            onFlip={() => setFlippedCard(i)}
          />
        ))}
      </ul>
    </section>
  );
}