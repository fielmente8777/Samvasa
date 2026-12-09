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

  if (pathName === "/thank-you/") return null;

  return (
    <footer className="max_screen_width bg-[#111111] text-white/75 text-[15px] mt-2 md:mt-4 pt-12 md:pt-16 lg:pt-[72px] pb-24 lg:pb-7">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] gap-8 lg:gap-10">
          <div className="flex flex-col gap-4">
            <div className="relative w-20 aspect-[360/348]">
              <Image
                src={footerData.logo}
                alt="Samvasa"
                fill
                sizes="80px"
                className="object-contain"
              />
            </div>
            <p className="text-sm max-w-60">{footerData.tagline}</p>
          </div>

          {footerData.stays.map((stay) => (
            <div key={stay.name} className="flex flex-col gap-3 text-sm">
              <p className="font-primary text-xl text-white">{stay.name}</p>
              <p>{stay.address}</p>
              <Link href={stay.link} target="_blank" rel="noreferrer" className="text-gold hover:text-white transition-colors w-fit">
                {stay.cta}
              </Link>
            </div>
          ))}

          <div className="flex flex-col gap-3 text-sm">
            <p className="font-primary text-xl text-white">Contact</p>
            <Link href={contact.callCta} className="inline-flex items-center gap-2.5 text-white hover:text-gold"><LuPhone className="text-gold" />{contact.phoneLabel}</Link>
            <Link href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 text-white hover:text-gold"><LuMail className="text-gold" />{contact.email}</Link>
            <Link href={contact.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-white hover:text-gold">
              <LuInstagram className="text-gold" />
              {contact.instagramLabel}
            </Link>
          </div>
        </div>

        {/* mobile: one line together; desktop: either side */}
        <div className="border-t border-white/12 pt-5 flex justify-between gap-2 text-[13px] md:text-sm text-white/65">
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
