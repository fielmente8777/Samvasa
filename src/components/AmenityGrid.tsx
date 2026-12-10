import ResponsiveText from "./ResponsiveText";

// grey tiles with a round white icon, used for villa and city amenities
interface AmenityGridProps {
  title: string;
  items: { icon: React.ReactNode; text: string; textMobile?: string }[];
  className?: string;
}

const AmenityGrid: React.FC<AmenityGridProps> = ({ title, items, className = "" }) => (
  <div className={className}>
    <p className="mb-3 md:mb-4 text-[11px] md:text-[13px] uppercase tracking-[0.22em] font-semibold text-green">{title}</p>
    <ul className="grid grid-cols-2 gap-2 md:gap-3.5">
      {items.map((item) => (
        <li
          key={item.text}
          className="group flex items-center gap-3 rounded-2xl bg-background px-3 py-3.5 md:px-4 md:py-3.5 text-[15px] text-dark cursor-default transition-all duration-300 hover:bg-dark hover:text-white hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(26,27,26,0.18)]"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 shrink-0 rounded-full bg-background2 text-gold flex items-center justify-center transition-all duration-300 group-hover:bg-gold group-hover:text-dark group-hover:rotate-[10deg] group-hover:scale-110">
            {item.icon}
          </span>
          <ResponsiveText text={item.text} mobile={item.textMobile} />
        </li>
      ))}
    </ul>
  </div>
);

export default AmenityGrid;
