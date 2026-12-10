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
import { LuHouse } from "react-icons/lu";
import { landingPageData } from "./pageData";

type VillaProps = typeof landingPageData.villa;

const VillaSection: React.FC<VillaProps> = ({
  eyebrow,
  tag,
  tagMobile,
  title,
  description,
  descriptionMobile,
  details,
  book,
  ask,
  amenitiesTitle,
  amenities,
  image,
  galleryTitle,
  gallery,
}) => {
  // desktop: beside the details; mobile: full width, after the gallery
  const buttons = (className: string) => (
    <div className={className}>
      <LinkButton href={book.link} label={book.label} arrowIcon className={`${btnStyles.gold} max-md:w-full!`} />
      <LinkButton href={ask.link} label={ask.label} whatsAppIcon className={`${btnStyles.outline} max-md:w-full!`} />
    </div>
  );

  return (
    <SectionWithContainer sectionId="villa" sectionClassName="bg-background2 scroll-mt-4" containerClassName="flex flex-col gap-8 lg:gap-14">
      <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 lg:gap-16 items-start">
        <div className="flex flex-col gap-6 md:gap-7">
          <NameBadge icon={<LuHouse />} name={eyebrow} caption={<ResponsiveText text={tag} mobile={tagMobile} />} />
          <SectionHeading title={title} description={description} wrapperClassName="max-md:hidden" />
          <SectionHeading title={title} description={descriptionMobile} wrapperClassName="md:hidden" />
          <DetailList items={details} />
          {buttons("max-md:hidden flex flex-wrap gap-3")}
        </div>
        <div className="flex flex-col gap-3.5">
          <AmenityGrid title={amenitiesTitle} items={amenities} />
          <ZoomImage src={image} alt="Pool and sun deck at the villa" className="max-md:hidden rounded-[20px] h-[250px]" />
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <Gallery id="villa-gallery" title={galleryTitle} categories={gallery} />
        {buttons("md:hidden flex flex-col gap-2.5")}
      </div>
    </SectionWithContainer>
  );
};

export default VillaSection;
