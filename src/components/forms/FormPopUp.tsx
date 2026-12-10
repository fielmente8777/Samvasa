"use client";

import { useWebContext } from "@/context-api/WebContext";
import { useEffect } from "react";
import { LuX } from "react-icons/lu";
import EnquiryForm from "./EnquiryForm";

// enquiry form in a modal; opened by any LinkButton whose href is "#form"
const FormPopUp = () => {
  const { isOpenFormPopUp, setIsOpenFormPopUp } = useWebContext();

  useEffect(() => {
    if (!isOpenFormPopUp) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpenFormPopUp(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpenFormPopUp, setIsOpenFormPopUp]);

  if (!isOpenFormPopUp) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book the villa"
      className="modal-fade fixed inset-0 z-[60] bg-[rgba(17,17,17,.72)] backdrop-blur-sm overflow-y-auto"
      onClick={() => setIsOpenFormPopUp(false)}
    >
      <div className="min-h-full flex items-center justify-center p-3 md:p-6">
        <div className="modal-pop relative w-full max-w-[1100px]" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setIsOpenFormPopUp(false)}
            aria-label="Close"
            className="absolute -top-2 -right-2 md:-top-4 md:-right-4 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full bg-dark text-white flex items-center justify-center shadow-lg transition-transform hover:rotate-90"
          >
            <LuX size={20} />
          </button>
          <EnquiryForm title="Book the villa" />
        </div>
      </div>
    </div>
  );
};

export default FormPopUp;
