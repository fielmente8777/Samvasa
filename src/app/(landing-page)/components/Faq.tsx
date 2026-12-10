"use client";

import Accordion from "@/components/accordion/Accordion";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Link from "next/link";
import { useState } from "react";
import { landingPageData } from "./pageData";

type FaqProps = typeof landingPageData.faq;

const Faq: React.FC<FaqProps> = ({ eyebrow, title, description, contacts, items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionWithContainer sectionClassName="bg-background2" containerClassName="grid lg:grid-cols-[4fr_7fr] gap-8 lg:gap-16 items-start">
      <div className="flex flex-col gap-6 md:gap-7 lg:sticky lg:top-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} wrapperClassName="max-md:hidden" />
        {/* mobile design: ornament + eyebrow + title only, no contact card */}
        <SectionHeading eyebrow={eyebrow} title={title} textCenter wrapperClassName="md:hidden" />
        <div className="max-md:hidden rounded-3xl bg-background p-[26px] flex flex-col gap-1.5">
          {contacts.map((c) => (
            <Link
              key={c.link}
              href={c.link}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 min-h-11 text-[15px] md:text-base text-dark hover:text-green transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-background2 text-gold flex items-center justify-center transition-all duration-300 group-hover:bg-dark group-hover:text-gold group-hover:scale-110 group-hover:rotate-[-8deg]">{c.icon}</span>
              {c.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item, index) => (
          <Accordion
            key={item.q}
            q={item.q}
            a={item.a}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </SectionWithContainer>
  );
};

export default Faq;
