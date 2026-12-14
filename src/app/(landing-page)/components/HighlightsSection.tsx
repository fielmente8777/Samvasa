import AutoSlideRow from "@/components/AutoSlideRow";
import ResponsiveText from "@/components/ResponsiveText";
import { SectionWithContainer } from "@/components/sectionComponants";
import { landingPageData } from "./pageData";

type HighlightsProps = { items: typeof landingPageData.highlights };

// desktop: 5-up grid; mobile: horizontal swipe row (as in the mobile design)
const HighlightsSection: React.FC<HighlightsProps> = ({ items }) => (
  <SectionWithContainer defaultPadding={false} sectionClassName="pt-9 md:pt-14">
    <AutoSlideRow as="ul" cloneClassName="lg:hidden" className="flex lg:grid lg:grid-cols-5 gap-3 md:gap-4 overflow-x-auto lg:overflow-visible hide-scroll snap-x scroll-px-4 -mx-4 px-4 lg:mx-0 lg:px-0 pt-2 -mt-2 pb-4 -mb-4">
      {items.map((item) => (
        <li
          key={item.title}
          className="group snap-start shrink-0 basis-[158px] md:basis-[190px] lg:basis-auto bg-dark text-white rounded-[20px] md:rounded-3xl px-3 py-6 md:px-4 md:py-7 text-center flex flex-col items-center gap-2 md:gap-3 border border-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_24px_50px_rgba(17,17,17,0.28)]"
        >
          <span className="w-12 h-12 md:w-[58px] md:h-[58px] rounded-full border border-gold/55 bg-gold/10 text-gold text-xl md:text-2xl flex items-center justify-center transition-all duration-500 group-hover:bg-gold group-hover:text-dark group-hover:scale-110 group-hover:rotate-[8deg]">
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
    </AutoSlideRow>
  </SectionWithContainer>
);

export default HighlightsSection;
