import Headings from "./Headings";

interface SectionHeadingProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  textCenter?: boolean;
  light?: boolean;
  ornament?: boolean;
  wrapperClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

// gold line + diamond ornament shown above centred section headings (from the design)
export const Ornament = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    width="132"
    height="22"
    viewBox="0 0 132 22"
    fill="none"
    stroke="#B99D75"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`block w-[110px] md:w-[132px] h-auto ${className}`}
  >
    <path d="M0 11h40M92 11h40" />
    <path d="M46 18a7 7 0 0 1 14 0M72 18a7 7 0 0 1 14 0" />
    <path d="M66 3l8 8-8 8-8-8z" />
    <path d="M66 7.5l3.5 3.5-3.5 3.5-3.5-3.5z" />
  </svg>
);

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  level = 2,
  textCenter = false,
  light = false,
  ornament = textCenter,
  wrapperClassName = "",
  titleClassName = "",
  descriptionClassName = "",
}) => {
  return (
    <div
      className={`flex flex-col ${textCenter ? "items-center text-center max-w-[760px] mx-auto" : ""} ${wrapperClassName}`}
    >
      {ornament && <Ornament className="mb-3.5 md:mb-[18px]" />}
      {eyebrow && (
        <p className={`text-[11px] md:text-[13px] uppercase tracking-[0.22em] font-semibold ${light ? "text-gold" : "text-green"}`}>
          {eyebrow}
        </p>
      )}
      {title && (
        <Headings
          level={level}
          heading={title}
          className={`font-primary text-[31px]/[1.15] md:text-5xl/[1.12] ${eyebrow ? "mt-2.5 md:mt-3.5" : ""} ${
            light ? "text-white" : "text-dark"
          } ${titleClassName}`}
        />
      )}
      {description && (
        <p
          className={`mt-3 md:mt-[18px] text-base md:text-lg/[1.65] ${light ? "text-white/85" : "text-text"} ${descriptionClassName}`}
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )}
    </div>
  );
};

export default SectionHeading;
