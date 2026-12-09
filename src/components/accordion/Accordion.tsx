"use client";

import { LuMinus, LuPlus } from "react-icons/lu";

interface AccordionProps {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}

const Accordion: React.FC<AccordionProps> = ({ q, a, isOpen, onToggle }) => {
  return (
    <div className="rounded-[20px] bg-background overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-[22px] text-left"
      >
        <h3 className="font-primary text-dark text-lg md:text-[21px]">{q}</h3>
        <span className="shrink-0 w-9 h-9 md:w-[38px] md:h-[38px] rounded-full bg-background2 text-dark flex items-center justify-center">
          {isOpen ? <LuMinus /> : <LuPlus />}
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 md:px-6 md:pb-6 text-[15px] md:text-base max-w-[640px]">{a}</p>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
