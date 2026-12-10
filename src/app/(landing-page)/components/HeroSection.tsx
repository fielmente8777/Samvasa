import EnquiryForm from "@/components/forms/EnquiryForm";
import HeroSlider from "@/components/HeroSlider";
import { Container, Section } from "@/components/sectionComponants";
import { contact } from "@/utils/constent";
import Image from "next/image";
import Link from "next/link";
import { LuMessageCircle, LuPhone } from "react-icons/lu";
import { landingPageData } from "./pageData";

type HeroProps = typeof landingPageData.hero;

const iconBtn =
  "pill w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/40 text-white flex items-center justify-center";

const HeroSection: React.FC<HeroProps> = ({ slides, logo, eyebrow, title, description, bookUrl, chips }) => {
  return (
    <Section defaultPadding={false} className="px-2 md:px-4 pt-2 md:pt-4">
      {/* full-bleed rounded banner, like the design */}
      <header className="relative rounded-3xl md:rounded-[32px] overflow-hidden text-white min-h-[600px] md:min-h-[720px] lg:min-h-[780px] flex flex-col">
        <HeroSlider slides={slides} />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(17,17,17,.62)_0%,rgba(17,17,17,.18)_38%,rgba(17,17,17,.30)_62%,rgba(17,17,17,.86)_100%)]"
        />

        {/* top bar: call + WhatsApp | logo | Book Now */}
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-4 md:px-9 md:py-5">
          <div className="flex gap-1.5">
            <Link href={contact.callCta} className={iconBtn} aria-label="Call Samvasa">
              <LuPhone size={20} />
            </Link>
            <Link href={contact.WhatsappCta} target="_blank" rel="noreferrer" className={`${iconBtn} max-sm:hidden`} aria-label="WhatsApp Samvasa">
              <LuMessageCircle size={20} />
            </Link>
          </div>
          <div className="relative w-16 md:w-[86px] aspect-[360/348]">
            <Image src={logo} alt="Samvasa" fill priority sizes="86px" className="object-contain" />
          </div>
          <div className="flex justify-end">
            <Link href={contact.WhatsappCta} target="_blank" rel="noreferrer" className={`${iconBtn} sm:hidden`} aria-label="WhatsApp Samvasa">
              <LuMessageCircle size={20} />
            </Link>
            <Link
              href={bookUrl}
              target="_blank"
              rel="noreferrer"
              className="pill rounded-full bg-gold text-dark text-sm md:text-[17px] px-5 md:px-6 min-h-11 md:min-h-12 max-sm:hidden inline-flex items-center"
            >
              Book Now
            </Link>
          </div>
        </div>

        {/* centred copy */}
        <div className="hero-stagger relative flex-1 flex flex-col items-center justify-center text-center gap-4 md:gap-5 px-4 md:px-10 pt-6 pb-44 md:pb-56">
          <p className="text-xs md:text-sm uppercase tracking-[0.15em] font-medium">{eyebrow}</p>
          <h1 className="font-primary text-[2.4rem]/[1.1] md:text-6xl/[1.08] lg:text-[76px]/[1.05] max-w-[940px]">{title}</h1>
          <p className="sr-only">{description}</p>
          <ul className="flex flex-wrap justify-center gap-2 md:gap-2.5 mt-2">
            {chips.map((chip) => (
              <li
                key={chip.text}
                className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/28 backdrop-blur-md px-3.5 md:px-[18px] py-2 md:py-2.5 text-sm md:text-[15px]"
              >
                <span className="text-gold">{chip.icon}</span>
                {chip.text}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* enquiry form overlaps the bottom of the banner */}
      <Container className="relative z-10 -mt-36 md:-mt-44">
        <div id="form" className="max-w-[1100px] mx-auto scroll-mt-6">
          <EnquiryForm />
        </div>
      </Container>
    </Section>
  );
};

export default HeroSection;
