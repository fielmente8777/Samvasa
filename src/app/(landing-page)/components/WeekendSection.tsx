import { Container, Section } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import AutoSlideRow from "@/components/AutoSlideRow";
import Reveal from "@/components/Reveal";
import ZoomImage from "@/components/ZoomImage";
import { landingPageData } from "./pageData";

type WeekendProps = typeof landingPageData.weekend;

const WeekendSection: React.FC<WeekendProps> = ({ eyebrow, eyebrowMobile, title, titleMobile, description, items }) => {
  return (
    <Section defaultPadding={false} className="px-2 md:px-4">
      <div className="bg-dark rounded-3xl md:rounded-[32px] py-12 md:py-16 lg:py-24">
        <Container>
          <Reveal className="flex flex-col gap-7 lg:gap-14">
            <div>
              <SectionHeading eyebrow={eyebrow} title={title} description={description} light textCenter wrapperClassName="max-md:hidden" />
              <SectionHeading eyebrow={eyebrowMobile} title={titleMobile} description={description} light textCenter wrapperClassName="md:hidden" />
            </div>
            {/* desktop: 4-up; mobile: swipe row */}
            <AutoSlideRow cloneClassName="lg:hidden" className="flex lg:grid lg:grid-cols-4 gap-2.5 md:gap-[18px] overflow-x-auto hide-scroll snap-x scroll-px-4 -mx-4 px-4 lg:mx-0 lg:px-0">
              {items.map((item) => (
                <article
                  key={item.time}
                  className="relative snap-start shrink-0 basis-[240px] md:basis-[300px] lg:basis-auto h-80 md:h-[400px] lg:h-[440px] rounded-[20px] md:rounded-3xl overflow-hidden"
                >
                  <ZoomImage src={item.image} alt={item.title} sizes="(max-width: 1024px) 240px, 25vw" className="absolute! inset-0" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(17,17,17,0)_35%,rgba(17,17,17,.88)_100%)]"
                  />
                  {/* text sits over the photo */}
                  <div className="absolute inset-x-0 bottom-0 p-[18px] md:p-6 flex flex-col gap-1.5 md:gap-2 text-white pointer-events-none">
                    <span className="w-10 h-10 md:w-[46px] md:h-[46px] rounded-full bg-[rgba(17,17,17,.55)] border border-gold/60 text-gold text-lg flex items-center justify-center">
                      {item.icon}
                    </span>
                    <span className="text-[11px] md:text-xs uppercase tracking-[0.22em] font-semibold text-gold">{item.time}</span>
                    <h3 className="font-primary text-[21px] md:text-[25px]/tight">{item.title}</h3>
                    <p className="max-md:hidden text-[15px] text-white/85">{item.text}</p>
                  </div>
                </article>
              ))}
            </AutoSlideRow>
          </Reveal>
        </Container>
      </div>
    </Section>
  );
};

export default WeekendSection;
