"use client";
import { getDateInputLimits } from "@/hooks/getDateInputLimits";
import useBookingForm from "@/hooks/useBookingForm";
import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import {
  LuCalendarCheck,
  LuCalendarDays,
  LuChevronLeft,
  LuChevronRight,
  LuGift,
  LuHouse,
  LuMail,
  LuMessageCircle,
  LuMinus,
  LuPhone,
  LuPlus,
  LuUser,
  LuUsers,
} from "react-icons/lu";

const stayOptions = [
  "Samvasa by the Sea – Villa",
  "Samvasa City Edition – Anna Nagar",
];

interface Props {
  title?: string;
  subtitle?: string;
  className?: string;
}

// design: grey rounded tile, icon on the left, small green label above the input
const fieldClass =
  "fld flex items-center gap-3 min-h-14 md:min-h-16 px-4 md:px-[18px] py-2.5 bg-background rounded-2xl border border-transparent cursor-text";
const labelClass = "text-[11px] uppercase tracking-[0.1em] font-semibold text-green";
const inputClass =
  "w-full min-w-0 h-6 bg-transparent text-[15px] md:text-base text-dark placeholder:text-[#7A7A7A] focus:outline-none";

const Field = ({
  label,
  icon,
  error,
  className = "",
  compact = false,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  error?: string;
  className?: string;
  compact?: boolean;
  children: React.ReactNode;
}) => (
  <div className={`flex flex-col gap-1 ${className}`}>
    <label className={`${fieldClass} ${compact ? "gap-2! px-3! md:px-3.5!" : ""}`}>
      <span className="text-gold text-lg shrink-0">{icon}</span>
      <span className="flex flex-col gap-0.5 flex-1 min-w-0">
        <span className={labelClass}>{label}</span>
        {children}
      </span>
    </label>
    {error && <p className="text-red-700 text-xs">{error}</p>}
  </div>
);

const Counter = ({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) => {
  const btn =
    "w-8 h-8 rounded-full border border-dark/40 text-dark flex items-center justify-center transition-colors hover:bg-dark hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-dark";
  return (
    <div className="flex items-center justify-between gap-6">
      <span className="text-sm text-dark">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label}`} className={btn} disabled={value <= min} onClick={() => onChange(value - 1)}>
          <LuMinus />
        </button>
        <span className="w-5 text-center text-sm text-dark">{value}</span>
        <button type="button" aria-label={`More ${label}`} className={btn} disabled={value >= max} onClick={() => onChange(value + 1)}>
          <LuPlus />
        </button>
      </div>
    </div>
  );
};

// adults / children counter in a popover (max 12 guests, the villa's limit)
const MAX_GUESTS = 12;
const GuestPicker = ({ onChange, className = "" }: { onChange: (v: string) => void; className?: string }) => {
  const [open, setOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const summary = `${adults} Adult${adults > 1 ? "s" : ""}${
    children ? `, ${children} Child${children > 1 ? "ren" : ""}` : ""
  }`;

  useEffect(() => onChange(summary), [summary]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className={`${fieldClass} w-full text-left cursor-pointer`}>
        <span className="text-gold text-lg shrink-0">
          <LuUsers />
        </span>
        <span className="flex flex-col gap-0.5 flex-1 min-w-0">
          <span className={labelClass}>Guests</span>
          <span className="flex items-center gap-2 h-6 text-[15px] md:text-base text-dark">
            <span className="truncate">{summary}</span>
            <IoIosArrowDown className={`ml-auto text-sm shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
        </span>
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-2 z-30 w-full min-w-64 rounded-2xl bg-background2 border border-line shadow-[0_16px_40px_rgba(26,27,26,0.15)] p-4 flex flex-col gap-4">
          <Counter label="Adults" value={adults} min={1} max={MAX_GUESTS - children} onChange={setAdults} />
          <Counter label="Children" value={children} min={0} max={MAX_GUESTS - adults} onChange={setChildren} />
        </div>
      )}
    </div>
  );
};

// custom dropdown: the native <select> list sits flush to the edge with no padding
const StayPicker = ({ value, onChange, className = "" }: { value: string; onChange: (v: string) => void; className?: string }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`${fieldClass} w-full text-left cursor-pointer`}
      >
        <span className="text-gold text-lg shrink-0">
          <LuHouse />
        </span>
        <span className="flex flex-col gap-0.5 flex-1 min-w-0">
          <span className={labelClass}>Stay</span>
          <span className="flex items-center gap-2 h-6 text-[15px] md:text-base text-dark">
            <span className="truncate">{value}</span>
            <IoIosArrowDown className={`ml-auto text-sm shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="dropdown-pop absolute left-0 top-full mt-2 z-30 w-full min-w-64 rounded-2xl bg-background2 border border-line shadow-[0_16px_40px_rgba(26,27,26,0.15)] p-2 flex flex-col gap-1"
        >
          {stayOptions.map((o) => (
            <li key={o} role="option" aria-selected={o === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
                className={`w-full text-left rounded-xl px-4 py-3 text-[15px] transition-colors ${
                  o === value ? "bg-dark text-white" : "text-dark hover:bg-background"
                }`}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// dates travel as "YYYY-MM-DD" strings (what the booking API takes); built from local parts, no timezone shifts
const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parseKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return { y, m: m - 1, d };
};
const nextDay = (k: string) => {
  const { y, m, d } = parseKey(k);
  const t = new Date(y, m, d + 1);
  return toKey(t.getFullYear(), t.getMonth(), t.getDate());
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const formatDate = (k: string) => {
  const { y, m, d } = parseKey(k);
  return `${pad(d)}-${pad(m + 1)}-${y}`;
};

// the month grid; mounted only while open, so it starts on the picked date's month (else the first allowed one)
const Calendar = ({
  label,
  value,
  min,
  rangeStart,
  rangeEnd,
  className,
  onPick,
}: {
  label: string;
  value: string;
  min?: string;
  rangeStart?: string;
  rangeEnd?: string;
  className: string;
  onPick: (v: string) => void;
}) => {
  const [view, setView] = useState(() => {
    const base = value || min;
    if (base) {
      const { y, m } = parseKey(base);
      return { y, m };
    }
    const t = new Date();
    return { y: t.getFullYear(), m: t.getMonth() };
  });
  const minMonth = min ? parseKey(min) : null;
  const atMinMonth = !!(minMonth && view.y === minMonth.y && view.m === minMonth.m);
  const shift = (step: number) =>
    setView((v) => {
      const t = new Date(v.y, v.m + step, 1);
      return { y: t.getFullYear(), m: t.getMonth() };
    });
  const navBtn =
    "w-9 h-9 rounded-full border border-dark/20 text-dark flex items-center justify-center transition-colors hover:bg-dark hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-dark";

  return (
    <div
      role="dialog"
      aria-label={`Choose ${label.toLowerCase()} date`}
      className={`dropdown-pop absolute top-full mt-2 z-30 w-[300px] rounded-2xl bg-background2 border border-line shadow-[0_16px_40px_rgba(26,27,26,0.15)] p-4 ${className}`}
    >
      <div className="flex items-center justify-between mb-3">
        <button type="button" aria-label="Previous month" className={navBtn} disabled={atMinMonth} onClick={() => shift(-1)}>
          <LuChevronLeft />
        </button>
        <p className="font-primary text-lg text-dark">
          {MONTHS[view.m]} {view.y}
        </p>
        <button type="button" aria-label="Next month" className={navBtn} onClick={() => shift(1)}>
          <LuChevronRight />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((w) => (
          <span key={w} className="text-[11px] uppercase tracking-[0.1em] font-semibold text-green py-1">
            {w}
          </span>
        ))}
        {Array.from({ length: new Date(view.y, view.m, 1).getDay() }, (_, i) => (
          <span key={`pad-${i}`} />
        ))}
        {Array.from({ length: new Date(view.y, view.m + 1, 0).getDate() }, (_, i) => {
          const key = toKey(view.y, view.m, i + 1);
          const disabled = !!min && key < min;
          const selected = key === value;
          const edge = key === rangeStart || key === rangeEnd;
          const inRange = !!rangeStart && !!rangeEnd && key > rangeStart && key < rangeEnd;
          return (
            <button
              key={key}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              onClick={() => onPick(key)}
              className={`h-9 rounded-full text-sm transition-colors ${
                selected
                  ? "bg-dark text-white"
                  : edge
                    ? "bg-gold text-dark"
                    : inRange
                      ? "bg-gold/25 text-dark"
                      : disabled
                        ? "text-dark/25 cursor-not-allowed"
                        : "text-dark hover:bg-background"
              } ${key === min && !rangeStart && !selected ? "ring-1 ring-gold" : ""}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// calendar popover in the same card style as the Stay / Guests dropdowns
const DatePicker = ({
  label,
  value,
  min,
  rangeStart,
  rangeEnd,
  open,
  onOpenChange,
  onChange,
  error,
  className = "",
  popClassName = "left-0",
}: {
  label: string;
  value: string;
  min?: string;
  rangeStart?: string;
  rangeEnd?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (v: string) => void;
  error?: string;
  className?: string;
  popClassName?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) onOpenChange(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onOpenChange(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  return (
    <div ref={ref} className={`relative flex flex-col gap-1 ${className}`}>
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`${fieldClass} gap-2! px-3! md:px-3.5! w-full text-left cursor-pointer ${open ? "border-gold!" : ""}`}
      >
        <span className="text-gold text-lg shrink-0">
          <LuCalendarDays />
        </span>
        <span className="flex flex-col gap-0.5 flex-1 min-w-0">
          <span className={labelClass}>{label}</span>
          <span className={`h-6 truncate text-[15px] md:text-base ${value ? "text-dark" : "text-[#7A7A7A]"}`}>
            {value ? formatDate(value) : "dd-mm-yyyy"}
          </span>
        </span>
      </button>
      {error && <p className="text-red-700 text-xs">{error}</p>}

      {open && (
        <Calendar
          label={label}
          value={value}
          min={min}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          className={popClassName}
          onPick={(v) => {
            onChange(v);
            onOpenChange(false);
          }}
        />
      )}
    </div>
  );
};

const EnquiryForm: React.FC<Props> = ({
  title = "Plan your stay",
  subtitle = "Dates and rates, answered on WhatsApp",
  className = "",
}) => {
  const { isSubmitting, errors, handleSubmit, formData, handleChange, setFieldValue } =
    useBookingForm({ includeCheckIn: true, includeCheckOut: true, defaults: { stay: stayOptions[0] } });

  // read the clock after mount: Cache Components blocks `new Date()` during prerender
  const [minDate, setMinDate] = useState<string | undefined>();
  const [openDate, setOpenDate] = useState<"in" | "out" | null>(null);
  useEffect(() => {
    setMinDate(getDateInputLimits({ showPast: false, showFuture: true }).min);
  }, []);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-background2 rounded-3xl md:rounded-[28px] shadow-[0_30px_80px_rgba(17,17,17,0.16)] text-left ${className}`}
    >
      <div className="p-4 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-4 md:mb-5">
          <p className="font-primary text-2xl md:text-[30px] text-dark">{title}</p>
          <p className="max-md:hidden inline-flex items-center gap-2 text-[15px] text-text">
            <LuMessageCircle className="text-green" />
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          <Field label="Full name" icon={<LuUser />} error={errors.name} className="col-span-2">
            <input name="name" autoComplete="name" className={inputClass} placeholder="Your name" value={formData.name} onChange={handleChange} />
          </Field>
          <Field label="Phone / WhatsApp" icon={<LuPhone />} error={errors.phone} className="col-span-2">
            <span className="flex items-center gap-2.5">
              <span className="text-[15px] md:text-base font-medium text-dark">+91</span>
              <span aria-hidden="true" className="w-px h-[18px] bg-dark/20" />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                className={inputClass}
                placeholder="98400 00000"
                value={formData.phone}
                onChange={handleChange}
              />
            </span>
          </Field>
          <Field label="Email" icon={<LuMail />} error={errors.email} className="col-span-2">
            <input name="email" type="email" autoComplete="email" className={inputClass} placeholder="you@email.com" value={formData.email} onChange={handleChange} />
          </Field>
          <StayPicker className="col-span-2" value={formData.stay || stayOptions[0]} onChange={(v) => setFieldValue("stay", v)} />
          <DatePicker
            label="Check-in"
            value={formData.checkIn || ""}
            min={minDate}
            rangeStart={formData.checkIn}
            rangeEnd={formData.checkOut}
            open={openDate === "in"}
            onOpenChange={(o) => setOpenDate(o ? "in" : null)}
            onChange={(v) => {
              setFieldValue("checkIn", v);
              // check-out must stay after check-in; then go straight to picking it
              if (formData.checkOut && formData.checkOut <= v) setFieldValue("checkOut", "");
              setTimeout(() => setOpenDate("out"), 0);
            }}
            error={errors.checkIn}
            className="max-lg:col-span-1"
          />
          <DatePicker
            label="Check-out"
            value={formData.checkOut || ""}
            min={formData.checkIn ? nextDay(formData.checkIn) : minDate}
            rangeStart={formData.checkIn}
            rangeEnd={formData.checkOut}
            open={openDate === "out"}
            onOpenChange={(o) => setOpenDate(o ? "out" : null)}
            onChange={(v) => setFieldValue("checkOut", v)}
            error={errors.checkOut}
            className="max-lg:col-span-1"
            popClassName="right-0 lg:right-auto lg:left-0"
          />
          <GuestPicker className="col-span-2" onChange={(v) => setFieldValue("guests", v)} />
          <button
            type="submit"
            disabled={isSubmitting}
            className="pill col-span-2 lg:col-span-6 min-h-13 md:min-h-[62px] rounded-full bg-gold text-dark text-base md:text-[19px] inline-flex items-center justify-center gap-2.5 disabled:opacity-70"
          >
            <LuCalendarCheck />
            {isSubmitting ? "Sending..." : "Check availability & rates"}
          </button>
        </div>
      </div>

      <p className="rounded-b-3xl md:rounded-b-[28px] bg-background px-4 md:px-7 py-3.5 text-[13px] md:text-[15px] text-dark flex items-center md:justify-center gap-2.5">
        <LuGift className="text-gold shrink-0 text-base" />
        <span>
          Book direct for our <b className="font-semibold">best rate</b> and a <b className="font-semibold">late checkout</b>
        </span>
      </p>
    </form>
  );
};

export default EnquiryForm;
