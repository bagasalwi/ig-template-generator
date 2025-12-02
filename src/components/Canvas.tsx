import React, { forwardRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Instagram, Globe, Music2 } from "lucide-react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CanvasProps {
  title: string;
  source: string;
  imageSrc: string | null;
  logoSrc: string | null;
  showNewsBadge: boolean;
  newsBadgeText: string;
  scale?: number;
}

export const Canvas = forwardRef<HTMLDivElement, CanvasProps>(
  (
    {
      title,
      source,
      imageSrc,
      logoSrc,
      showNewsBadge,
      newsBadgeText,
      scale = 1,
    },
    ref
  ) => {
    return (
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="relative overflow-hidden shadow-2xl"
      >
        <div
          ref={ref}
          className="relative flex h-[1350px] w-[1080px] flex-col bg-white text-black overflow-hidden font-sans"
        >
          {/* Header / Logos */}
          <div className="flex h-32 items-center justify-center gap-8 pt-12">
            {/* Logo */}
            <div className="flex items-center justify-center">
              <img
                src={logoSrc || "/mokultur-logo.png"}
                alt="Logo"
                className="h-10 object-contain"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="px-16 pt-8 pb-4">
            {/* News Badge */}
            {showNewsBadge && (
              <div className="mb-4 inline-block rounded-2xl bg-[#E8FF00] px-6 py-2">
                <span className="text-2xl font-black italic text-black tracking-tight">
                  {newsBadgeText || "News"}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="mb-4 font-sans text-6xl font-black leading-[1.1] tracking-tight text-black">
              {title ||
                "MC Bakal Bisa Gunain Power Godzilla? Toho Umumkan Anime Baru Godzila"}
            </h1>

            {/* Source */}
            <p className="text-2xl font-medium text-black">
              Via : {source || "x (toho)"}
            </p>
          </div>

          {/* Image Area */}
          <div className="relative flex-1 w-full overflow-hidden mt-2">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="Content"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="h-full w-full bg-gray-200 flex items-center justify-center text-gray-400 text-4xl font-bold">
                IMAGE PLACEHOLDER
              </div>
            )}

            {/* Gradient Overlay at bottom for footer blend */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black via-black/80 to-transparent" />
          </div>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 z-20 pb-8 pt-4">
            <div className="flex items-center justify-center gap-6 text-[#E8FF00]">
              <div className="flex items-center gap-1.5">
                <Instagram className="h-6 w-6" />
                <span className="text-xl font-bold">@mokultur</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="h-6 w-6" />
                <span className="text-xl font-bold">
                  mokultur.seputarotaku.com
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Music2 className="h-6 w-6" />
                <span className="text-xl font-bold">@mokultur</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

Canvas.displayName = "Canvas";
