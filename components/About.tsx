import Image from "next/image";
import { Phone } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section className="overflow-hidden bg-[#FFF9F2] py-16">
      <div className="mx-auto grid max-w-[1366px] items-center gap-8 px-4 lg:grid-cols-[1fr_1.35fr]">
        <div className="text-center lg:self-start lg:pt-4 lg:text-right">
          <Reveal>
            <h2 className="inline-block rounded-2xl border-b-2 border-brand px-4 pb-2 text-3xl font-black shadow-[0_6px_6px_-4px_rgb(0_0_0/0.3)]">
              درباره مجلس آرا
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-8 text-lg font-bold">
              جزئیات حرفه‌ای، تجربه‌ای ماندگار
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-8 leading-10 text-stone-600">
              مجلس آرا ارائه‌دهنده مجموعه‌ای از{" "}
              <strong className="text-ink">
                خدمات پذیرایی، کترینگ، تشریفات و خدمات نمایشگاهی
              </strong>{" "}
              است. از کافه‌بار و فینگرفود گرفته تا تأمین نیروی انسانی، گل و تاج
              گل و غرفه‌سازی، تلاش می‌کنیم تمام جزئیات رویداد شما با{" "}
              <strong className="text-ink">نظم، کیفیت و هماهنگی</strong> اجرا شود.
            </p>
          </Reveal>

          <Reveal delay={450}>
            <p className="mt-6 leading-10 text-stone-600">
              ما با شناخت نیاز هر رویداد، خدمات خود را متناسب با فضای اجرا و نوع
              مراسم ارائه می‌دهیم تا تجربه‌ای حرفه‌ای و به‌یادماندنی برای شما و
              مهمانانتان رقم بخورد.
            </p>
          </Reveal>

          <Reveal delay={600}>
            <a
              href="tel:02122269808"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 font-bold text-white transition hover:brightness-110"
            >
              تماس مستقیم <Phone size={18} />
            </a>
          </Reveal>
        </div>

        <Reveal from="left" delay={200}>
          <Image
            src="/services/about.webp"
            alt="درباره مجلس آرا"
            width={1024}
            height={683}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="h-auto w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}