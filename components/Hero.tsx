import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section className="relative h-[500px] overflow-hidden bg-cream">
      <Image
        src="/services/hero-mobile.webp"
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="object-cover lg:hidden"
      />

      <div className="absolute inset-y-0 left-0 hidden w-[98%] overflow-hidden rounded-r-[98%] lg:block">
        <Image
          src="/services/heroweb.webp"
          alt="میز پذیرایی مجلس آرا"
          fill
          loading="eager"
          sizes="60vw"
          className="object-cover object-left"
        />
      </div>

      <div className="relative mx-auto flex h-full max-w-[1366px] items-start justify-center px-4 pt-8 lg:items-center lg:justify-start lg:pt-0">
        <div className="w-full max-w-[460px] text-center">
          <Reveal>
            <p className="text-xl font-bold">خدمات پذیرایی و تشریفات</p>
          </Reveal>

          <Reveal delay={200}>
            <h1 className="my-3 text-6xl font-black [text-shadow:0_0_14px_rgb(249_112_47/0.5)] lg:text-7xl">
              مجلس آرا
            </h1>
          </Reveal>

          <Reveal delay={400}>
            <p className="mx-auto max-w-[320px] leading-7 text-stone-600 lg:max-w-none">
              مجلس آرا مجری تخصصی نمایشگاه‌های لوکس و رویدادهای رسمی با خدماتی
              بی‌نقص، طراحی چشم‌نواز و تشریفاتی در شأن برند شما .
            </p>
          </Reveal>

          <Reveal delay={600}>
            <div className="mt-4 flex flex-col items-center gap-2 lg:mt-6 lg:flex-row lg:justify-center lg:gap-5">
              <a
                href="#services"
                className="flex w-40 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand py-2 text-sm font-bold text-white lg:w-auto lg:px-7 lg:py-2.5 lg:text-base"
              >
                مشاهده خدمات <ArrowLeft size={18} />
              </a>
              <Link
                href="#"
                className="flex w-40 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-brand py-2 text-sm font-bold lg:w-auto lg:px-7 lg:py-2.5 lg:text-base"
              >
                ارتباط با ما <Phone size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}