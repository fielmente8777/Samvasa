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
              <Link href={stay.mapLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-white hover:text-gold transition-colors w-fit">
                <DirectionIcon />
                Get Direction
              </Link>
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

// same zigzag "get directions" arrow used in other projects' footers
const DirectionIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gold shrink-0" aria-hidden="true">
    <path
      d="M20.0031 14.9996C20.0031 14.9996 22.0021 13.5266 22.0021 12.9996C22.0021 12.4726 20.0021 10.9996 20.0021 10.9996M21.7771 12.8666C20.3651 13.1566 17.7191 13.2696 16.4091 10.8166C15.8661 9.95258 15.9681 8.50658 15.9681 6.86058C15.9341 6.19058 15.3621 4.96958 13.9301 5.00058C12.4981 5.03158 12.0281 6.20658 11.9721 6.79058V16.9016C11.9861 17.7536 11.4921 18.9986 9.97607 18.9986C8.49607 18.9986 7.91607 17.6866 8.04407 16.7036C8.39007 14.0396 7.58107 11.2466 4.08107 11.0026H1.99707"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LandingFooter;
