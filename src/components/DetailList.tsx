// label/value facts in a bordered rounded box (check-in, guests, price…)
const DetailList: React.FC<{ items: { label: string; value: string }[]; className?: string }> = ({
  items,
  className = "",
}) => (
  <dl className={`grid grid-cols-3 border border-line rounded-2xl md:rounded-[20px] overflow-hidden divide-x divide-line ${className}`}>
    {items.map((d) => (
      <div key={d.label} className="group px-3 py-3.5 md:px-[18px] md:py-4 cursor-default transition-colors duration-300 hover:bg-dark">
        <dt className="text-[11px] md:text-xs uppercase tracking-[0.1em] font-semibold text-green transition-colors duration-300 group-hover:text-gold">{d.label}</dt>
        <dd className="mt-1 font-primary text-lg md:text-[22px] text-dark transition-all duration-300 group-hover:text-white group-hover:translate-x-1">{d.value}</dd>
      </div>
    ))}
  </dl>
);

export default DetailList;
