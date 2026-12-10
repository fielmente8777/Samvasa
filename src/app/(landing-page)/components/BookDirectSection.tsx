import LinkButton from "@/components/buttons/LinkButton";
import { btnStyles } from "@/components/buttons/btnStyles";
import ResponsiveText from "@/components/ResponsiveText";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import ZoomImage from "@/components/ZoomImage";
import { landingPageData } from "./pageData";

type BookDirectProps = typeof landingPageData.bookDirect;

const BookDirectSection: React.FC<BookDirectProps> = ({ image, eyebrow, title, items, button }) => {
  const cta = (className: string) => (
    <LinkButton href={button.link} label={button.label} arrowIcon className={`${btnStyles.gold} pointer-events-auto ${className}`} />
  );

  return (
    <SectionWithContainer sectionClassName="pb-0! md:pb-0! lg:pb-0!">
      <div className="relative rounded-3xl md:rounded-[32px] overflow-hidden text-white">
        <ZoomImage src={image} alt="" sizes="100vw" className="absolute! inset-0" />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(17,17,17,.78)] pointer-events-none" />
        <div className="relative px-5 py-8 md:px-12 md:py-14 lg:px-16 lg:py-[72px] grid grid-cols-1 lg:grid-cols-[1fr_2fr] items-center gap-6 lg:gap-14 pointer-events-none">
          {/* title with the button under it */}
          <div className="flex flex-col items-start gap-6 md:gap-8">
            <SectionHeading eyebrow={eyebrow} title={title} light />
            {cta("max-md:hidden")}
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-4">
            {items.map((item) => (
              <li
                key={item.title}
                className="group pointer-events-auto cursor-default rounded-2xl md:rounded-[20px] bg-white/8 border border-white/16 p-3.5 md:p-[22px] flex max-md:items-center md:flex-col gap-3.5 md:gap-2 backdrop-blur-[2px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/14 hover:border-gold/70 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,0,0,0.35)]"
              >
                <span className="self-start max-md:self-center text-gold text-xl shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.75)]">{item.icon}</span>
                <span className="flex flex-col md:gap-2">
                  <b className="font-primary font-normal text-lg md:text-[21px]">{item.title}</b>
                  <span className="text-sm md:text-[15px] text-white/85">
                    <ResponsiveText text={item.text} mobile={item.textMobile} />
                  </span>
                </span>
              </li>
            ))}
          </ul>
          {cta("md:hidden w-full!")}
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default BookDirectSection;
