// dark / gold pill with a round icon, the property name and a small caption
interface NameBadgeProps {
  icon: React.ReactNode;
  name: string;
  caption: React.ReactNode;
  dark?: boolean;
  size?: "md" | "lg";
}

const NameBadge: React.FC<NameBadgeProps> = ({ icon, name, caption, dark = true, size = "md" }) => (
  <div
    className={`inline-flex items-center gap-3 md:gap-3.5 rounded-full py-2 pl-2 pr-5 md:pr-6 w-fit max-w-full ${
      dark ? "bg-dark text-white" : "bg-gold text-dark"
    }`}
  >
    <span
      className={`shrink-0 rounded-full flex items-center justify-center text-lg ${
        size === "lg" ? "w-11 h-11 md:w-[50px] md:h-[50px]" : "w-11 h-11 md:w-[46px] md:h-[46px]"
      } ${dark ? "bg-gold text-dark" : "bg-dark text-gold"}`}
    >
      {icon}
    </span>
    <span className="flex flex-col min-w-0">
      <span className={`font-primary ${size === "lg" ? "text-xl md:text-[26px]" : "text-lg md:text-[22px]"}`}>{name}</span>
      <span className="text-[10px] md:text-[11px] uppercase tracking-[0.1em] font-medium opacity-80 mt-0.5">{caption}</span>
    </span>
  </div>
);

export default NameBadge;
