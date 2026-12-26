"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

const articles = [
  {
    title: "طرز تهیه انواع قهوه؛ آموزش ۱۵ مدل قهوه کافی‌شاپی در خانه",
    text: "با طرز تهیه انواع قهوه از اسپرسو و ریسترتو تا...",
    date: "دی 5, 1405",
  },
  {
    title: "طرز تهیه چلوکباب کوبیده رستورانی؛ راز کباب نرم، آبدار و خوش‌طعم",
    text: "طرز تهیه چلوکباب کوبیده رستورانی با گوشت آبدار، برنج زعفرانی...",
    date: "دی 5, 1405",
  },
  {
    title: "تهیه کاناپه پنیر گردو؛ یک فینگرفود مجلسی",
    text: "طرز تهیه کاناپه پنیر گردو با نان تست...",
    date: "دی 5, 1405",
  },
  {
    title: "خدمات پذیرایی تولد سعادت‌آباد | فینگرفود و تشریفات تولد",
    text: "منوی متنوع فینگرفود، غذای گرم،...",
    date: "دی 1, 1405",
  },
  {
    title: "خدمات پذیرایی ختم سعادت‌آباد | پذیرایی محترمانه مراسم ترحیم",
    text: "هماهنگی پذیرایی مراسم ترحیم،...",
    date: "دی 1, 1405",
  },
  {
    title: "خدمات فینگرفود سعادت‌آباد | سفارش فینگرفود مجالس",
    text: "سفارش انواع فینگرفود سرد و...",
    date: "دی 1, 1405",
  },
];

// سه کارت اول دوباره آخر لیست میاد تا حلقه بی‌پرش باشه
const slides = [...articles, ...articles.slice(0, 3)];

export default function Articles() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);

  const next = () => {
    setAnimate(true);
    setIndex((i) => (i >= articles.length ? 1 : i + 1));
  };

  const goTo = (i: number) => {
    setAnimate(true);
    setIndex(i);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 3500);
    return () => clearInterval(timer);
  }, [paused, index]);

  return (
    <section className="bg-cream py-12">
      <div className="mx-auto grid max-w-[1216px] grid-cols-1 items-center gap-8 px-4 lg:grid-cols-[340px_minmax(0,1fr)]">
        {" "}
        <div className="text-center">
          <h2 className="inline-block rounded-2xl border-b-2 border-brand px-4 pb-2 text-2xl font-black shadow-[0_6px_6px_-4px_rgb(0_0_0/0.3)]">
            آخرین اخبار و مقالات
          </h2>
          <Image
            src="/blog/news.webp"
            alt=""
            width={1024}
            height={773}
            sizes="340px"
            className="mx-auto mt-6 h-auto w-full max-w-[340px]"
          />
        </div>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}>
          <div
            className="overflow-hidden [--per:1] sm:[--per:2] xl:[--per:3]"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (dx > 50) next();
              if (dx < -50) goTo(index > 0 ? index - 1 : articles.length - 1);
            }}>
            <ul
              className={`flex ${animate ? "transition-transform duration-500" : ""}`}
              style={{
                transform: `translateX(calc(${index} * 100% / var(--per)))`,
              }}
              onTransitionEnd={(e) => {
                if (e.target !== e.currentTarget || index < articles.length)
                  return;
                setAnimate(false); // بی‌صدا برگرد اول
                setIndex(0);
              }}>
              {slides.map((item, i) => (
                <li key={i} className="w-[calc(100%/var(--per))] shrink-0 p-3">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-cream shadow-[0_0_10px_rgb(0_0_0/0.2)]">
                    <div className="relative aspect-video">
                      <Image
                        src={`/blog/${(i % articles.length) + 1}.webp`}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1280px) 280px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                      <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full border border-brand bg-white px-2 py-0.5 text-xs font-bold">
                        <Clock size={12} className="text-brand" />
                        {item.date}
                      </span>
                      {/* موج نارنجی */}
                      <svg
                        viewBox="0 0 100 12"
                        preserveAspectRatio="none"
                        className="absolute -bottom-px h-6 w-full">
                        <path
                          d="M0 3Q12 -2 25 3T50 3T75 3T100 3V12H0Z"
                          fill="#f9702f"
                        />
                        <path
                          d="M0 8Q12 3 25 8T50 8T75 8T100 8V12H0Z"
                          fill="#fff8f2"
                        />
                      </svg>
                    </div>

                    <div className="flex grow flex-col p-4">
                      <h3 className="line-clamp-2 text-sm font-black leading-6">
                        {item.title}
                      </h3>
                      <p className="mt-2 truncate text-xs text-stone-500">
                        {item.text}
                      </p>
                      <Link
                        href="#"
                        className="mt-4 flex items-center gap-2 self-end rounded-lg bg-brand px-4 py-2 text-xs font-bold text-white shadow-md">
                        مشاهده مقاله <ArrowLeft size={14} />
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-2 flex justify-center gap-2">
            {articles.map((item, i) => (
              <button
                key={item.title}
                onClick={() => goTo(i)}
                aria-label={`مقاله ${i + 1}`}
                className={`size-2 cursor-pointer rounded-full ${
                  index % articles.length === i ? "bg-black" : "bg-stone-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
