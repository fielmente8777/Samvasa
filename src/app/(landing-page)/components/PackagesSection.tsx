import LinkButton from "@/components/buttons/LinkButton";
import { WhatsAppIcon } from "@/components/buttons/LinkButton";
import { btnStyles } from "@/components/buttons/btnStyles";
import ResponsiveText from "@/components/ResponsiveText";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Link from "next/link";
import { landingPageData } from "./pageData";

type PackagesProps = typeof landingPageData.packages;

const iconCircle = "shrink-0 rounded-full bg-background text-gold text-xl flex items-center justify-center";

const PackagesSection: React.FC<PackagesProps> = ({ eyebrow, title, description, descriptionMobile, note, items }) => (
  <SectionWithContainer containerClassName="flex flex-col gap-7 lg:gap-14">
    <div>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} textCenter wrapperClassName="max-md:hidden" />
      <SectionHeading eyebrow={eyebrow} title={title} description={descriptionMobile} textCenter wrapperClassName="md:hidden" />
    </div>

    {/* desktop: cards */}
    <div className="max-md:hidden grid grid-cols-2 lg:grid-cols-4 gap-[18px]">
      {items.map((item) => (
        <article
          key={item.title}
          className="group relative bg-background2 rounded-3xl px-[26px] py-[30px] flex flex-col gap-3 border border-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:border-gold/40 hover:shadow-[0_30px_60px_rgba(26,27,26,0.14)]"
        >
          <span className={`${iconCircle} w-[54px] h-[54px] mb-1.5 transition-all duration-500 group-hover:bg-gold group-hover:text-dark group-hover:scale-110 group-hover:rotate-[-8deg]`}>{item.icon}</span>
          <p className="text-xs uppercase tracking-[0.22em] font-semibold text-green">{item.tag}</p>
          <h3 className="font-primary text-[27px] text-dark">{item.title}</h3>
          <p className="text-base flex-1">{item.text}</p>
          <LinkButton href={item.link} label="Get a quote" whatsAppIcon className={`${btnStyles.outlineSoft} w-full! mt-1.5 font-medium group-hover:bg-dark group-hover:border-dark group-hover:text-white!`} />
        </article>
      ))}
    </div>

    {/* mobile: tappable rows */}
    <div className="md:hidden flex flex-col gap-2.5">
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3.5 p-4 rounded-[20px] bg-background2 text-text transition-transform active:scale-[0.98]"
        >
          <span className={`${iconCircle} w-[50px] h-[50px]`}>{item.icon}</span>
          <span className="flex-1 min-w-0">
            <span className="block text-[10px] uppercase tracking-[0.22em] font-semibold text-green">
              <ResponsiveText text={item.tag} mobile={item.tagMobile} />
            </span>
            <span className="block font-primary text-[22px] text-dark">{item.title}</span>
            <span className="block text-sm">{item.textMobile ?? item.text}</span>
          </span>
          <span className="text-dark shrink-0">
            <WhatsAppIcon />
          </span>
        </Link>
      ))}
      <p className="text-center text-sm mt-2">{note}</p>
    </div>
  </SectionWithContainer>
);

export default PackagesSection;
