"use client";

import { WhatsAppIcon } from "@/components/buttons/LinkButton";
import { contact } from "@/utils/constent";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LuArrowRight, LuPhone } from "react-icons/lu";

// mobile quick actions: white pill with call, WhatsApp and Book Now (as in the mobile design).
// It slides away while the hero is on screen, so it never covers the banner.
const MobileBar = () => {
  const pathName = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathName?.replace(/\/$/, "") === "/thank-you") return null;

  const icon = "h-[52px] rounded-full bg-background text-dark flex items-center justify-center";

  return (
    <nav
      aria-label="Quick actions"
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-2.5 pb-3.5 bg-[linear-gradient(180deg,rgba(17,17,17,0),rgba(17,17,17,.35))] transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-[52px_52px_1fr] gap-2 p-1.5 rounded-full bg-white shadow-[0_12px_30px_rgba(17,17,17,.25)]">
        <Link href={contact.callCta} className={icon} aria-label="Call">
          <LuPhone size={20} />
        </Link>
        <Link href={contact.WhatsappCta} target="_blank" rel="noreferrer" className={icon} aria-label="WhatsApp">
          <WhatsAppIcon />
        </Link>
        <Link
          href={contact.waText("Hi Samvasa, I'd like to book a stay")}
          target="_blank"
          rel="noreferrer"
          className="h-[52px] rounded-full bg-gold text-dark text-[17px] flex items-center justify-center gap-2"
        >
          Book Now
          <LuArrowRight />
        </Link>
      </div>
    </nav>
  );
};

export default MobileBar;
