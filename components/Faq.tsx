"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Minus, Plus } from "lucide-react";
import animation from "@/data/faq-lottie.json";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const faqs = [
  {
    q: "خدمات پذیرایی نمایشگاهی مجلس آرا شامل چه مواردی است؟",
    a: "مجلس آرا خدمات پذیرایی نمایشگاهی را متناسب با نوع رویداد، تعداد مهمانان و فضای برگزاری ارائه می‌دهد. این خدمات می‌تواند شامل پذیرایی گرم و سرد، سرو غذا، نوشیدنی، فینگرفود و تأمین نیروی پذیرایی باشد.",
  },
  {
    q: "کافه بار نمایشگاهی مجلس آرا برای چه رویدادهایی قابل اجرا است؟",
    a: "کافه بار و نوشیدنی مجلس آرا برای نمایشگاه‌ها، همایش‌ها، رویدادهای سازمانی و مراسم مختلف قابل اجراست و منوی نوشیدنی و نحوه ارائه خدمات بر اساس نوع رویداد و نیاز مجموعه برنامه‌ریزی می‌شود.",
  },
  {
    q: "خدمات فینگرفود مجلس آرا برای پذیرایی نمایشگاهی چگونه انجام می‌شود؟",
    a: "مجلس آرا با ارائه فینگرفودهای متنوع و مناسب رویداد، امکان پذیرایی شیک و سریع از مهمانان نمایشگاه‌ها و مراسم را فراهم می‌کند. انتخاب منو بر اساس تعداد مهمانان، نوع رویداد و زمان پذیرایی انجام می‌شود.",
  },
  {
    q: "کترینگ نمایشگاهی مجلس آرا چه خدماتی ارائه می‌دهد؟",
    a: "خدمات غذا و کترینگ مجلس آرا شامل برنامه‌ریزی منو، تهیه و آماده‌سازی غذا و هماهنگی فرآیند سرو برای نمایشگاه‌ها، همایش‌ها و رویدادهای سازمانی است. منو و شیوه اجرا متناسب با تعداد مهمانان و شرایط هر پروژه تعیین می‌شود.",
  },
  {
    q: "تأمین نیروی انسانی و تشریفات",
    a: "مجلس آرا با توجه به نیاز هر رویداد، امکان تأمین نیروی انسانی موردنیاز در بخش‌های پذیرایی، تشریفات، مهمانداری و خدمات اجرایی را فراهم می‌کند. تعداد و نوع نیروها بر اساس ابعاد و نوع رویداد تعیین خواهد شد.",
  },
  {
    q: "خدمات گل و تاج گل مجلس آرا برای چه مراسمی ارائه می‌شود؟",
    a: "مجلس آرا خدمات گل‌آرایی و تهیه تاج گل را برای مراسم مختلف ارائه می‌دهد. طراحی و انتخاب گل، ابعاد و سبک تاج گل متناسب با نوع مراسم، فضای برگزاری و سفارش مجموعه انجام می‌شود.",
  },
  {
    q: "غرفه‌سازی نمایشگاهی مجلس آرا شامل طراحی و اجرای غرفه می‌شود؟",
    a: "بله، مجلس آرا خدمات غرفه‌سازی و سازه نمایشگاهی را از مرحله طراحی تا اجرای نهایی ارائه می‌دهد. طراحی غرفه بر اساس ابعاد فضای اختصاص‌یافته، نوع فعالیت مجموعه، هویت بصری و اهداف حضور در نمایشگاه انجام می‌شود.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="overflow-hidden bg-white py-10 lg:min-h-[600px] lg:bg-[url('/services/faq-bg.webp')] lg:bg-cover lg:bg-center">
      <div className="text-center">
        <h2 className="inline-block rounded-2xl border-b-2 border-brand px-4 pb-2 text-2xl font-black shadow-[0_6px_6px_-4px_rgb(0_0_0/0.3)]">
          سوالات متداول
        </h2>
      </div>

      <div className="mx-auto mt-12 grid max-w-[900px] items-center gap-8 px-4 lg:grid-cols-[520px_1fr]">
        <ul className="border border-stone-200 bg-cream">
          {faqs.map(({ q, a }, i) => {
            const isOpen = openIndex === i;

            return (
              <li key={q} className="border-b border-stone-200 last:border-b-0">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className={`flex w-full cursor-pointer items-center gap-2 px-3 py-3 text-right text-sm font-bold transition-colors hover:text-brand ${
                    isOpen ? "text-brand" : ""
                  }`}
                >
                  {isOpen ? (
                    <Minus size={14} strokeWidth={4} className="shrink-0" />
                  ) : (
                    <Plus size={14} strokeWidth={4} className="shrink-0" />
                  )}
                  {q}
                </button>

                <div
                  id={`faq-${i}`}
                  inert={!isOpen}
                  className={`grid transition-all duration-400 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] border-t border-stone-200 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="m-2 rounded-lg bg-ink px-3 py-3 text-[13px] font-bold leading-6 text-white">
                      {a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* انیمیشن فضای خالی زیاد داره، برای همین بزرگش کردیم */}
        <div className="pointer-events-none hidden scale-150 lg:block">
          <Lottie animationData={animation} loop />
        </div>
      </div>
    </section>
  );
}