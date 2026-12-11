import LinkButton from "@/components/buttons/LinkButton";
import { btnStyles } from "@/components/buttons/btnStyles";
import NameBadge from "@/components/NameBadge";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import ResponsiveText from "@/components/ResponsiveText";
import ImageSlider from "@/components/ImageSlider";
import Link from "next/link";
import { LuMapPin } from "react-icons/lu";
import { landingPageData } from "./pageData";

type StaysProps = typeof landingPageData.stays;

const StaysSection: React.FC<StaysProps> = ({ eyebrow, title, description, descriptionMobile, cards }) => (
  <SectionWithContainer containerClassName="flex flex-col gap-8 lg:gap-12">
    <div>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} textCenter wrapperClassName="max-md:hidden" />
      <SectionHeading eyebrow={eyebrow} title={title} description={descriptionMobile} textCenter wrapperClassName="md:hidden" />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
      {cards.map((card) => (
        <article
          key={card.name}
          className="group/card bg-background2 rounded-3xl md:rounded-[28px] overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(26,27,26,0.07)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_34px_80px_rgba(26,27,26,0.16)]"
        >
          <div className="relative h-60 md:h-80 lg:h-[380px]">
            <ImageSlider images={card.images} sizes="(max-width: 768px) 100vw, 50vw" className="absolute! inset-0" />
            {/* location label over the photo */}
            <span className="absolute z-20 left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/92 px-4 py-2 text-sm text-dark pointer-events-none">
              <LuMapPin className="text-gold" />
              <ResponsiveText text={card.location} mobile={card.locationMobile} />
            </span>
          </div>
          <div className="p-5 md:p-8 flex flex-col gap-3.5 flex-1">
            <NameBadge icon={card.icon} name={card.name} caption={card.tag} dark={card.dark} size="lg" />
            <p className="text-base md:text-[17px]">
              <ResponsiveText text={card.text} mobile={card.textMobile} />
            </p>
            <ul className="flex max-md:flex-nowrap flex-wrap gap-1.5 md:gap-2 mt-1">
              {card.features.map((f) => (
                <li
                  key={f.text}
                  className="group/chip inline-flex items-center gap-1.5 md:gap-2 rounded-full bg-background px-3 md:px-3.5 py-2 text-[13px] md:text-sm text-dark whitespace-nowrap cursor-default transition-all duration-300 hover:bg-dark hover:text-white hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(26,27,26,0.18)]"
                >
                  <span className="text-gold transition-transform duration-300 group-hover/chip:scale-125">{f.icon}</span>
                  <ResponsiveText text={f.text} mobile={f.textMobile} />
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <p className="text-[15px]">
                From <span className="font-primary text-2xl md:text-[30px] text-dark">{card.price.replace("From ", "")}</span>{" "}
                {card.priceNote}
              </p>
              {/* mobile: the two buttons share the card width */}
              <div className="flex gap-2.5 max-md:w-full">
                <Link href={card.photos} className={`${btnStyles.outline} inline-flex items-center justify-center border max-md:flex-1`}>
                  Photos
                </Link>
                <LinkButton href={card.book} label="Book now" className={`${btnStyles.gold} max-md:flex-1 max-md:w-auto!`} />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  </SectionWithContainer>
);

export default StaysSection;
