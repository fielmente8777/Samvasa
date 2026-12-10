import AmenityGrid from "@/components/AmenityGrid";
import LinkButton from "@/components/buttons/LinkButton";
import { btnStyles } from "@/components/buttons/btnStyles";
import DetailList from "@/components/DetailList";
import Gallery from "@/components/Gallery";
import NameBadge from "@/components/NameBadge";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import ResponsiveText from "@/components/ResponsiveText";
import ZoomImage from "@/components/ZoomImage";
import { LuBuilding2 } from "react-icons/lu";
import { landingPageData } from "./pageData";

type CityProps = typeof landingPageData.city;

const CitySection: React.FC<CityProps> = ({
  eyebrow,
  tag,
  tagMobile,
  title,
  description,
  descriptionMobile,
  image,
  amenitiesTitle,
  amenities,
  staysForTitle,
  staysFor,
  details,
  book,
  call,
  galleryTitle,
  gallery,
}) => {
  // desktop: under the details; mobile: full width, after the gallery
  const buttons = (className: string) => (
    <div className={className}>
      <LinkButton href={book.link} label={book.label} arrowIcon className={`${btnStyles.dark} max-md:w-full!`} />
      <LinkButton href={call.link} label={call.label} callIcon className={`${btnStyles.outline} max-md:w-full!`} />
    </div>
  );

  return (
    <SectionWithContainer sectionId="city" sectionClassName="bg-background2 scroll-mt-4" containerClassName="flex flex-col gap-8 lg:gap-14">
      <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-6 md:gap-8 lg:gap-16 items-start">
        <div className="flex flex-col gap-6 md:gap-7 lg:order-2">
          <NameBadge icon={<LuBuilding2 />} name={eyebrow} caption={<ResponsiveText text={tag} mobile={tagMobile} />} dark={false} />
          <SectionHeading title={title} description={description} wrapperClassName="max-md:hidden" />
          <SectionHeading title={title} description={descriptionMobile} wrapperClassName="md:hidden" />
          <div>
            <p className="mb-3 text-[11px] md:text-[13px] uppercase tracking-[0.22em] font-semibold text-green">{staysForTitle}</p>
            <ul className="flex flex-wrap gap-2">
              {staysFor.map((s) => (
                <li
                  key={s.text}
                  className="group inline-flex items-center gap-2 rounded-full border border-dark/14 px-4 py-2 text-sm md:text-[15px] text-dark cursor-default transition-all duration-300 hover:bg-dark hover:border-dark hover:text-white hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(26,27,26,0.18)]"
                >
                  <span className="text-gold transition-transform duration-300 group-hover:scale-125 group-hover:rotate-[-8deg]">{s.icon}</span>
                  {s.text}
                </li>
              ))}
            </ul>
          </div>
          <DetailList items={details} />
          {buttons("max-md:hidden flex flex-wrap gap-3")}
        </div>
        <div className="flex flex-col gap-6 md:gap-7 lg:order-1">
          <ZoomImage src={image} alt="Bright living room at City Edition" className="max-md:hidden rounded-[20px] h-[300px]" />
          <AmenityGrid title={amenitiesTitle} items={amenities} />
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <Gallery id="city-gallery" title={galleryTitle} titleMobile="Gallery · City Edition" categories={gallery} />
        {buttons("md:hidden flex flex-col gap-2.5")}
      </div>
    </SectionWithContainer>
  );
};

export default CitySection;
