import ResponsiveText from "@/components/ResponsiveText";
import { SectionWithContainer } from "@/components/sectionComponants";
import { landingPageData } from "./pageData";

type HighlightsProps = { items: typeof landingPageData.highlights };

// desktop: 5-up grid; mobile: horizontal swipe row (as in the mobile design)
const HighlightsSection: React.FC<HighlightsProps> = ({ items }) => (
  <SectionWithContainer defaultPadding={false} sectionClassName="pt-9 md:pt-14">
    <ul className="flex lg:grid lg:grid-cols-5 gap-3 md:gap-4 overflow-x-auto hide-scroll snap-x scroll-px-4 -mx-4 px-4 lg:mx-0 lg:px-0">
      {items.map((item) => (
        <li
          key={item.title}
          className="snap-start shrink-0 basis-[158px] md:basis-[190px] lg:basis-auto bg-dark text-white rounded-[20px] md:rounded-3xl px-3 py-6 md:px-4 md:py-7 text-center flex flex-col items-center gap-2 md:gap-3"
        >
          <span className="w-12 h-12 md:w-[58px] md:h-[58px] rounded-full border border-gold/55 bg-gold/10 text-gold text-xl md:text-2xl flex items-center justify-center">
            {item.icon}
          </span>
          <span className="font-primary text-lg md:text-[21px]">
            <ResponsiveText text={item.title} mobile={item.titleMobile} />
          </span>
          <span className="text-[13px] md:text-sm text-white/78">
            <ResponsiveText text={item.text} mobile={item.textMobile} />
          </span>
        </li>
      ))}
    </ul>
  </SectionWithContainer>
);

export default HighlightsSection;
