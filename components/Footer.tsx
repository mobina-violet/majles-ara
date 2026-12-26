"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, MapPin, Phone } from "lucide-react";

const services = [
  "فینگرفود",
  "غذا و کترینگ",
  "خدمات پذیرایی",
  "کافه بار و نوشیدنی",
  "نیروی انسانی و تشریفات",
  "خدمات نمایشگاهی",
];
const quick = ["خدمات", "مقالات", "درباره ما", "تماس با ما"];

const socials = [
  { name: "whatsapp", href: "https://wa.me/+989121148829" },
  { name: "bale", href: "#" },
  { name: "rubika", href: "https://rubika.ir/Mehdi4848sh" },
  { name: "eitaa", href: "https://eitaa.com/Majlesarashirazi" },
  { name: "telegram", href: "https://t.me/+989121148829" },
];

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 inline-block rounded-br-lg border-b border-r border-dashed border-white px-2 pb-2 font-black text-brand">
      {children}
    </h3>
  );
}

export default function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer className="border-t-2 border-brand bg-ink py-10 text-sm font-bold text-white">
      <div className="mx-auto grid max-w-[1216px] gap-10 px-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr_auto]">
        <div className="lg:border-l lg:border-white/20 lg:pl-8">
          <Image src="/logo/logo.png" alt="مجلس آرا" width={140} height={61} />
          <h3 className="mt-5 text-lg">عضویت در خبرنامه:</h3>
          <p className="mt-3 text-xs">
            برای آگاهی از آخرین اخبار، می‌توانید در خبرنامه ما عضو شوید
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-4 flex">
            <input
              type="email"
              required
              aria-label="ایمیل"
              placeholder="ایمیل خود را وارد کنید"
              className="min-w-0 grow rounded-r bg-white px-3 py-2 text-xs text-ink"
            />
            <button className="cursor-pointer rounded-l bg-brand px-5">
              ارسال
            </button>
          </form>
          {sent && (
            <p className="mt-2 text-xs text-brand">
              نسخه‌ی نمایشی؛ ایمیل ذخیره نمی‌شود.
            </p>
          )}
        </div>

        <div>
          <Title>خدمات ما</Title>
          <ul className="space-y-3">
            {services.map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-brand">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Title>دسترسی سریع</Title>
          <ul className="space-y-4">
            {quick.map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-brand">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic lg:-ml-6 lg:border-l lg:border-white/20">
          {" "}
          <Title>ارتباط با ما</Title>
          <ul className="space-y-4 text-xs">
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-gold" />
              <span>
                <a href="tel:09121148829">۰۹۱۲۱۱۴۸۸۲۹</a> |{" "}
                <a href="tel:09361148827">۰۹۳۶۱۱۴۸۸۲۷</a>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Building2 size={16} className="shrink-0 text-gold" />
              <a href="tel:02191558829">۰۲۱۹۱۵۵۸۸۲۹</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="shrink-0 text-gold" />
              نمایشگاه بین المللی تهران، روبروی سالن خلیج فارس
            </li>
          </ul>
        </address>

        <ul className="flex justify-center gap-6 sm:col-span-2 lg:col-span-1 lg:flex-col xl:-translate-x-10">
          {socials.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="block transition hover:scale-110">
                <Image
                  src={`/social/${name}.svg`}
                  alt=""
                  width={28}
                  height={28}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
