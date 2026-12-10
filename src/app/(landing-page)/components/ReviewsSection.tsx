import AutoScroll from "@/components/AutoScroll";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { LuCar, LuMapPin, LuQuote, LuStar } from "react-icons/lu";
import { landingPageData } from "./pageData";

type ReviewsProps = {
  reviews: typeof landingPageData.reviews;
  location: typeof landingPageData.location;
};

const ReviewsSection: React.FC<ReviewsProps> = ({ reviews, location }) => (
  <SectionWithContainer containerClassName="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-7 items-start lg:items-stretch">
    {/* reviews */}
    <div className="bg-background2 rounded-3xl md:rounded-[28px] px-5 py-6 md:p-10 flex flex-col gap-4 md:gap-6 min-w-0">
      <SectionHeading eyebrow={reviews.eyebrow} />
      <div className="flex items-center gap-3.5 md:gap-5">
        <p className="font-primary text-[58px] md:text-[80px] leading-none text-dark">{reviews.rating}</p>
        <div>
          <div role="img" aria-label={`${reviews.rating} out of 5 stars`} className="flex gap-0.5 text-gold">
            {[0, 1, 2, 3, 4].map((i) => (
              <LuStar key={i} className={i < 4 ? "fill-gold" : ""} />
            ))}
          </div>
          <p className="mt-1 md:mt-2 text-[13px] md:text-[15px]">{reviews.ratingLabel}</p>
        </div>
      </div>
      {/* reviews scroll upward on a loop; pause on hover, and can be scrolled by hand */}
      <div className="relative h-[380px] lg:h-auto lg:flex-1 lg:min-h-[280px]">
      <AutoScroll className="reviews-marquee absolute inset-0">
            <div className="flex flex-col gap-3 md:gap-5 pb-3 md:pb-5">
              {reviews.items.map((r) => (
                <blockquote
                  key={r.name}
                  className="rounded-2xl md:rounded-[20px] bg-background p-[18px] md:p-6 flex gap-4 border border-transparent transition-colors duration-300 hover:border-gold/40"
                >
                  <LuQuote className="max-md:hidden text-gold text-2xl shrink-0" />
                  <div>
                    <div className="flex gap-0.5 text-gold text-xs mb-2" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <LuStar key={i} className="fill-gold" />
                      ))}
                    </div>
                    <p className="text-[15px] md:text-base italic">{r.text}</p>
                    <footer className="mt-2 md:mt-3 text-[13px] md:text-sm font-semibold text-dark">
                      {r.name} · {r.source}
                    </footer>
                  </div>
                </blockquote>
              ))}
            </div>
      </AutoScroll>
      </div>
    </div>

    {/* getting here */}
    <div className="flex flex-col gap-3.5 md:gap-[18px]">
      <SectionHeading eyebrow={location.eyebrow} title={location.title} titleClassName="md:text-[40px]/tight!" wrapperClassName="max-md:hidden px-1" />
      <h2 className="md:hidden font-primary text-[31px] text-dark">{location.eyebrow}</h2>
      {location.places.map((p) => (
        <div
          key={p.name}
          className="group bg-background2 rounded-[20px] md:rounded-3xl p-5 md:p-7 flex flex-col gap-2 md:gap-3 border border-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_26px_56px_rgba(26,27,26,0.12)]"
        >
          <div className="flex items-center gap-2.5 md:gap-3.5">
            <span className="md:w-12 md:h-12 rounded-full md:bg-background text-gold text-xl flex items-center justify-center transition-all duration-500 md:group-hover:bg-gold md:group-hover:text-dark group-hover:scale-110">{p.icon}</span>
            <h3 className="font-primary text-xl md:text-2xl text-dark">{p.name}</h3>
          </div>
          <p className="flex gap-2.5 text-sm md:text-[15px]">
            <LuMapPin className="max-md:hidden text-gold shrink-0 mt-0.5" />
            {p.address}
          </p>
          {p.distances.length > 0 && (
            <>
              <ul className="max-md:hidden">
                {p.distances.map((d) => (
                  <li key={d.from} className="flex justify-between gap-3 py-3 border-t border-line text-[15px] transition-[padding] duration-300 hover:px-1.5">
                    <span className="inline-flex items-center gap-2.5 text-dark">
                      <span className="text-gold">{d.icon}</span>
                      {d.from}
                    </span>
                    <span className="text-right">{d.value}</span>
                  </li>
                ))}
              </ul>
              <p className="md:hidden flex items-center gap-2 text-sm">
                <LuCar className="text-gold shrink-0" />
                {p.distances.map((d) => `${d.value.split(" · ")[0]} ${d.from.toLowerCase()}`).join(" · ")}
              </p>
            </>
          )}
        </div>
      ))}
    </div>
  </SectionWithContainer>
);

export default ReviewsSection;
