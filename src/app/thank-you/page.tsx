import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import Image from "next/image";

export default function ThankYou() {
  return (
    <main className="bg-background min-h-screen flex items-center">
      <SectionWithContainer sectionClassName="w-full">
        <div className="flex flex-col gap-6 items-center justify-center text-center">
          <div className="relative aspect-[360/348] w-28">
            <Image
              src="/assets/6c29cdea1d9a7844e2b8a1bd24642f2b.png"
              alt="Samvasa"
              fill
              sizes="192px"
              priority
              className="object-contain"
            />
          </div>
          <p className="text-gold text-sm tracking-widest">
            THANK YOU FOR YOUR ENQUIRY
          </p>
          <h1 className="font-primary text-3xl md:text-5xl text-dark">
            We&apos;ll get back to you shortly.
          </h1>
          <LinkButton
            href="/"
            label="Back to Home"
            className="rounded-full bg-dark border-dark text-white text-sm"
          />
        </div>
      </SectionWithContainer>
    </main>
  );
}
