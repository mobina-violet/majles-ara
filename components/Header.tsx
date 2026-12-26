"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Flower2, Menu, Phone, X } from "lucide-react";
import { menuServices } from "@/data/Services";

const links = ["مقالات", "درباره ما", "تماس با ما"];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-40 bg-cream">
      <div className="mx-auto flex h-[82px] max-w-[1366px] items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Image src="/logo/logo.png" alt="مجلس آرا" width={100} height={40} />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-label="منو"
            aria-expanded={open}
            className="grid size-8 place-items-center rounded bg-stone-100 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <nav className="hidden h-full items-center gap-10 font-bold lg:flex">
          <Link href="/" className="text-brand">مجلس آرا</Link>

          <div className="group relative flex h-full items-center">
            <button className="flex cursor-pointer items-center gap-2 group-hover:text-brand group-focus-within:text-brand">
              خدمات <ChevronDown size={16} />
            </button>

            <ul className="invisible absolute right-0 top-[64px] grid w-[360px] grid-flow-col grid-rows-6 gap-x-3 bg-cream text-sm font-normal text-ink opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {menuServices.map((item) => (
                <li key={item} className="border-b border-stone-300">
                  <Link href="#" className="block px-7 py-3.5 hover:text-brand">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {links.map((item) => (
            <Link key={item} href="#" className="hover:text-brand">
              {item}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="hidden h-[42px] w-[150px] items-center justify-center gap-2 bg-brand font-bold text-white [clip-path:polygon(0_0,100%_0,95%_50%,100%_100%,0_100%,5%_50%)] lg:flex"
          >
            گل و تاج گل <Flower2 size={16} />
          </Link>
          <div className="border-l border-ink pl-3 text-left text-sm font-bold leading-6 lg:text-base">
            <a href="tel:02191558829" className="block">۰۲۱۹۱۵۵۸۸۲۹</a>
            <a href="tel:09121148829" className="block">۰۹۱۲۱۱۴۸۸۲۹</a>
          </div>
          <a
            href="tel:02191558829"
            aria-label="تماس"
            className="grid size-[52px] place-items-center rounded-full border border-gold bg-ink text-gold"
          >
            <Phone size={22} />
          </a>
        </div>
      </div>

      {open && (
        <nav className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto bg-cream p-4 shadow-xl lg:hidden">
          <details>
            <summary className="cursor-pointer py-3 font-bold">خدمات</summary>
            {menuServices.map((item) => (
              <Link key={item} href="#" className="block py-2 pr-4 text-sm">
                {item}
              </Link>
            ))}
          </details>
          {links.map((item) => (
            <Link key={item} href="#" className="block py-3 font-bold">
              {item}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}