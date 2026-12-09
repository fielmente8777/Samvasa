import EnquiryForm from "@/components/forms/EnquiryForm";
import { Container, Section } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Reveal from "@/components/Reveal";
import ZoomImage from "@/components/ZoomImage";
import { landingPageData } from "./pageData";

type FinalCtaProps = typeof landingPageData.finalCta;

const FinalCta: React.FC<FinalCtaProps> = ({ image, title, description }) => (
  <Section id="enquire" defaultPadding={false} className="px-2 md:px-4 pt-2 md:pt-4 scroll-mt-4">
    <div className="relative rounded-3xl md:rounded-[32px] overflow-hidden py-12 md:py-16 lg:py-24">
      <ZoomImage src={image} alt="" sizes="100vw" className="absolute! inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-[rgba(17,17,17,.72)] pointer-events-none" />
      <Container className="relative pointer-events-none">
        <Reveal className="flex flex-col gap-8 md:gap-10">
        <SectionHeading title={title} description={description} light textCenter />
        <div className="max-w-[1100px] w-full mx-auto pointer-events-auto">
          <EnquiryForm title="Your enquiry" subtitle="We reply on WhatsApp" />
        </div>
        </Reveal>
      </Container>
    </div>
  </Section>
);

export default FinalCta;
