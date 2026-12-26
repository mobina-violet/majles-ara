import { Phone } from "lucide-react";

export default function FloatingCall() {
  return (
    <a
      href="tel:09121111111"
      aria-label="تماس با ما"
      className="fixed bottom-12 right-6 z-50 grid size-14 place-items-center rounded-full bg-brand text-white shadow-lg ring-8 ring-brand/10 transition hover:scale-110"
    >
      <Phone />
    </a>
  );
}