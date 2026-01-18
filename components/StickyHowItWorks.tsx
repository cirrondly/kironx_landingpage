"use client";

import { useMemo, useState } from "react";
import SvgRightModal from "./SvgRightModal";

type Props = {
  youtubeUrl?: string;
};

const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/kironx-%E2%80%93-organic-growth-i/iighilamljdlogkncpanefijgbhnbdaf?hl=en-GB&utm_source=ext_sidebar";

export default function StickyHowItWorks({
  youtubeUrl = "https://www.youtube.com/watch?v=plTLt7cbJJ8",
}: Props) {
  const [open, setOpen] = useState(false);

  const embedSrc = useMemo(() => {
    try {
      const url = new URL(youtubeUrl);
      const id = url.searchParams.get("v") ?? "";
      if (!id) return "";
      const params = new URLSearchParams({
        rel: "0",
        modestbranding: "1",
        playsinline: "1",
      });
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${params.toString()}`;
    } catch {
      return "";
    }
  }, [youtubeUrl]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={
          "fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-6 sm:right-6 z-998 " +
          "rounded-full border border-stone-200/20 bg-stone-950/40 text-stone-100/90 backdrop-blur " +
          "px-4 py-2 text-sm tracking-tight shadow-[0_8px_30px_rgba(0,0,0,0.25)] " +
          "hover:bg-stone-950/55 hover:text-stone-50 transition-colors"
        }
      >
        ▶ See how KironX works
      </button>

      <SvgRightModal
        isOpen={open}
        onClose={() => setOpen(false)}
        ariaLabel="See how KironX works"
      >
        <div className="rounded-2xl border border-stone-400  backdrop-blur p-4 sm:p-6">

          <div className="w-full overflow-hidden rounded-xl border border-stone-200/10 ">
            <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
              {embedSrc ? (
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={embedSrc}
                  title="KironX product video"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-stone-200/70 text-sm">
                  Video unavailable.
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <button
                type="button"
                className="mt-8 px-[2.2rem] py-[0.85rem] rounded-[0.9rem] border-0 bg-[#f6f3ee] text-stone-900 hover:text-stone-300 hover:bg-stone-900 text-base font-semibold cursor-pointer will-change-[transform,opacity]"
                onClick={() => window.open(CHROME_STORE_URL, "_blank", "noopener,noreferrer")}
            >
                Install the Chrome Extension
            </button>
          </div>
        </div>
      </SvgRightModal>
    </>
  );
}
