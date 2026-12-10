"use client";
import { contact } from "@/utils/constent";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LuInstagram, LuMail, LuPhone } from "react-icons/lu";
import { Container } from "../sectionComponants";
import { footerData } from "./footerdata";

const LandingFooter = () => {
  const pathName = usePathname();
  // read the clock after mount: Cache Components blocks `new Date()` during prerender
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  if (pathName?.replace(/\/$/, "") === "/thank-you") return null;

  return (
    <footer className="max_screen_width bg-[#111111] text-white/80 text-base md:text-[17px] mt-2 md:mt-4 pt-12 md:pt-16 lg:pt-[72px] pb-24 lg:pb-7">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] gap-8 lg:gap-10">
          <div className="flex flex-col gap-4">
            <div className="relative w-24 aspect-[360/348]">
              <Image
                src={footerData.logo}
                alt="Samvasa"
                fill
                sizes="96px"
                className="object-contain"
              />
            </div>
            <p className="text-base md:text-[17px] max-w-72">{footerData.tagline}</p>
          </div>

          {footerData.stays.map((stay) => (
            <div key={stay.name} className="flex flex-col gap-3 text-base md:text-[17px]">
              <p className="font-primary text-2xl text-white">{stay.name}</p>
              <p>{stay.address}</p>
              <Link href={stay.link} target="_blank" rel="noreferrer" className="text-gold hover:text-white transition-colors w-fit">
                {stay.cta}
              </Link>
            </div>
          ))}

          <div className="flex flex-col gap-3 text-base md:text-[17px]">
            <p className="font-primary text-2xl text-white">Contact</p>
            <Link href={contact.callCta} className="inline-flex items-center gap-2.5 text-white hover:text-gold"><LuPhone className="text-gold" />{contact.phoneLabel}</Link>
            <Link href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 text-white hover:text-gold"><LuMail className="text-gold" />{contact.email}</Link>
            <Link href={contact.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-white hover:text-gold">
              <LuInstagram className="text-gold" />
              {contact.instagramLabel}
            </Link>
          </div>
        </div>

        {/* mobile: one line together; desktop: either side */}
        <div className="border-t border-white/12 pt-5 flex justify-between gap-2 text-sm md:text-base text-white/70">
          <p>
            © {year ?? ""} Samvasa
            <span className="md:hidden">
              {" "}· Powered by <b className="font-semibold text-white">Fielmente</b>
            </span>
          </p>
          <p className="max-md:hidden">
            Powered by <b className="font-semibold text-white">Fielmente</b>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default LandingFooter;
