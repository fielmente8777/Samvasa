import { WhatsAppIcon } from "@/components/buttons/LinkButton";
import type { Metadata } from "next";
import { contact } from "@/utils/constent";
import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft, LuCheck, LuPhone } from "react-icons/lu";

// post-form page: keep it out of search results
export const metadata: Metadata = {
  title: "Thank you | Samvasa",
  robots: { index: false, follow: false },
};

// full-screen photo with a dark wash, like the hero; the logo is white so it needs the dark backdrop
export default function ThankYou() {
  return (
    <main className="min-h-svh p-2 md:p-4 flex">
      <section className="relative flex-1 rounded-3xl md:rounded-[32px] overflow-hidden text-white flex items-center justify-center px-5 py-16">
        <Image
          src="/assets/3759374b83aca7e1bb5ce0728a11d577.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,.70)_0%,rgba(17,17,17,.55)_45%,rgba(17,17,17,.85)_100%)]"
        />

        <div className="hero-stagger relative max-w-[640px] flex flex-col items-center text-center gap-5 md:gap-6">
          <div className="relative w-20 md:w-24 aspect-[360/348]">
            <Image src="/assets/6c29cdea1d9a7844e2b8a1bd24642f2b.png" alt="Samvasa" fill priority sizes="96px" className="object-contain" />
          </div>
          <span className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gold text-dark text-2xl md:text-3xl flex items-center justify-center shadow-[0_0_0_10px_rgba(185,157,117,0.18)]">
            <LuCheck />
          </span>
          <p className="text-xs md:text-sm uppercase tracking-[0.22em] font-medium text-gold">Thank you for your enquiry</p>
          <h1 className="font-primary text-[2.3rem]/[1.1] md:text-6xl/[1.08]">We&apos;ll get back to you shortly</h1>
          <p className="text-base md:text-lg text-white/85 max-w-[480px]">
            The host will reply on WhatsApp with availability and a rate for your dates. Need it sooner? Message or call us.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-2 w-full sm:w-auto">
            <Link
              href="/"
              className="pill inline-flex items-center justify-center gap-2 rounded-full bg-gold text-dark text-base px-7 min-h-12"
            >
              <LuArrowLeft />
              Back to home
            </Link>
            <Link
              href={contact.WhatsappCta}
              target="_blank"
              rel="noreferrer"
              className="pill inline-flex items-center justify-center gap-2 rounded-full border border-white/50 text-white text-base px-7 min-h-12 hover:bg-white hover:text-dark transition-colors"
            >
              <WhatsAppIcon />
              WhatsApp us
            </Link>
          </div>
          <Link href={contact.callCta} className="inline-flex items-center gap-2 text-sm md:text-[15px] text-white/80 hover:text-gold transition-colors">
            <LuPhone className="text-gold" />
            {contact.phoneLabel}
          </Link>
        </div>
      </section>
    </main>
  );
}
