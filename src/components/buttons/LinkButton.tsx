"use client";

import { useWebContext } from "@/context-api/WebContext";
import Link from "next/link";
interface LinkButtonProps {
  href: string;
  label: string;
  className?: string;
  labelClass?: string;
  whatsAppIcon?: boolean;
  callIcon?: boolean;
  calendarIcon?: boolean;
  arrowIcon?: boolean;
  getDirectionIcon?: boolean;
  [key: string]: unknown;
  showSecureBadge?: boolean;
  secureBadgeText?: string;
}

const LinkButton: React.FC<LinkButtonProps> = ({
  href,
  label,
  className = "",
  labelClass = "",
  arrowIcon = false,
  whatsAppIcon = false,
  callIcon = false,
  calendarIcon = false,
  ...props
}) => {
  const { setIsOpenFormPopUp } = useWebContext();
  const baseClass = `inline-flex items-center justify-center gap-2 border w-fit px-4 py-2 font-medium transition-all duration-300 ease-in-out hover:scale-[0.97] active:scale-95 ${className}`;

  const content = (
    <>
      {whatsAppIcon && <WhatsAppIcon />}
      {callIcon && <CallIcon />}
      {calendarIcon && <CalendarIcon />}
      <span className={labelClass}>{label}</span>
      {arrowIcon && <ArrowIcon />}
    </>
  );

  if (href === "#form") {
    return (
      <button
        type="button"
        onClick={() => setIsOpenFormPopUp(true)}
        className={baseClass}
        {...props}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      target="_blank"
      rel="noreferrer"
      href={href}
      className={baseClass}
      {...props}
    >
      {content}
    </Link>
  );
};

export default LinkButton;

export const ArrowIcon = () => (
  <svg
    width={11}
    height={12}
    viewBox="0 0 11 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.7695 0.634306C11.0763 0.946722 11.0763 1.45326 10.7695 1.76567L1.86473 10.8323C1.5579 11.1447 1.06041 11.1447 0.753565 10.8323C0.446728 10.5199 0.446728 10.0134 0.753565 9.70103L9.65838 0.634306C9.9652 0.32189 10.4626 0.32189 10.7695 0.634306Z"
      fill="currentColor"
    />
    <path
      d="M0 1.19999C0 0.75817 0.35178 0.399994 0.785714 0.399994H10.2143C10.6482 0.399994 11 0.75817 11 1.19999V10.8C11 11.2418 10.6482 11.6 10.2143 11.6C9.78034 11.6 9.42857 11.2418 9.42857 10.8V1.99999H0.785714C0.35178 1.99999 0 1.64182 0 1.19999Z"
      fill="currentColor"
    />
  </svg>
);

// design uses a line chat bubble for WhatsApp links
export const WhatsAppIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" />
    <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
  </svg>
);

export const CallIcon = () => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.77198 2.43881L8.84898 2.09481C9.85698 1.77281 10.935 2.29381 11.367 3.31181L12.227 5.33981C12.602 6.22281 12.394 7.26181 11.713 7.90781L9.81998 9.70581C9.93665 10.7818 10.298 11.8408 10.904 12.8828C11.4803 13.8907 12.2524 14.773 13.175 15.4778L15.451 14.7178C16.313 14.4308 17.252 14.7618 17.781 15.5388L19.013 17.3488C19.629 18.2528 19.518 19.4988 18.755 20.2648L17.937 21.0858C17.123 21.9028 15.961 22.1998 14.885 21.8638C12.3463 21.0718 10.012 18.7208 7.88198 14.8108C5.74931 10.8941 4.99665 7.57148 5.62398 4.84281C5.88798 3.69481 6.70598 2.77981 7.77398 2.43881"
      fill="currentColor"
    />
  </svg>
);

export const CalendarIcon = () => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2 19C2 20.7 3.3 22 5 22H19C20.7 22 22 20.7 22 19V11H2V19ZM19 4H17V3C17 2.4 16.6 2 16 2C15.4 2 15 2.4 15 3V4H9V3C9 2.4 8.6 2 8 2C7.4 2 7 2.4 7 3V4H5C3.3 4 2 5.3 2 7V9H22V7C22 5.3 20.7 4 19 4Z"
      fill="currentColor"
    />
  </svg>
);

