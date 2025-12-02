"use client";

import React, { useState, useRef, useCallback } from "react";
import { toJpeg } from "html-to-image";
import { Canvas } from "@/components/Canvas";
import { ControlPanel } from "@/components/ControlPanel";

export default function Home() {
  const [title, setTitle] = useState(
    "MC Bakal Bisa Gunain Power Godzilla? Toho Umumkan Anime Baru Godzila"
  );
  const [source, setSource] = useState("x (toho)");
  const [showNewsBadge, setShowNewsBadge] = useState(true);
  const [newsBadgeText, setNewsBadgeText] = useState("News");
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoSrc(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExport = useCallback(async () => {
    if (canvasRef.current) {
      try {
        // Helper to fetch font and convert to base64
        const fetchFontAsBase64 = async (url: string) => {
          const response = await fetch(url);
          const blob = await response.blob();
          return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
        };

        // Fetch all required fonts
        const [regular, bold, black] = await Promise.all([
          fetchFontAsBase64("/fonts/Inter-Regular.ttf"),
          fetchFontAsBase64("/fonts/Inter-Bold.ttf"),
          fetchFontAsBase64("/fonts/Inter-Black.ttf"),
        ]);

        // Construct CSS with base64 fonts
        const fontEmbedCSS = `
          @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: 400;
            src: url('${regular}') format('truetype');
          }
          @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: 700;
            src: url('${bold}') format('truetype');
          }
          @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: 900;
            src: url('${black}') format('truetype');
          }
        `;

        const dataUrl = await toJpeg(canvasRef.current, {
          cacheBust: true,
          quality: 1.0,
          pixelRatio: 3,
          skipFonts: true, // Skip internal font parsing to avoid errors
          fontEmbedCSS, // Use our manually constructed CSS
          filter: (node: any) => {
            // Exclude script tags which might cause font parsing errors
            if (node.tagName === "SCRIPT") return false;
            return true;
          },
        });
        const link = document.createElement("a");
        link.download = "instagram-template.jpeg";
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error("Failed to export image", err);
      }
    }
  }, [canvasRef]);

  return (
    <main className="flex h-screen w-full flex-col md:flex-row bg-gray-50 overflow-hidden">
      {/* Left Panel - Controls */}
      <div className="w-full md:w-[400px] flex-shrink-0 p-6 h-[40%] md:h-full overflow-y-auto border-b md:border-b-0 md:border-r border-gray-200 bg-white z-10">
        <ControlPanel
          title={title}
          setTitle={setTitle}
          source={source}
          setSource={setSource}
          showNewsBadge={showNewsBadge}
          setShowNewsBadge={setShowNewsBadge}
          newsBadgeText={newsBadgeText}
          setNewsBadgeText={setNewsBadgeText}
          onImageUpload={handleImageUpload}
          onLogoUpload={handleLogoUpload}
          onExport={handleExport}
        />
      </div>

      {/* Right Panel - Preview */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8 bg-gray-100 overflow-auto">
        <div className="scale-[0.3] sm:scale-[0.4] md:scale-[0.5] lg:scale-[0.6] origin-center shadow-2xl">
          <Canvas
            ref={canvasRef}
            title={title}
            source={source}
            imageSrc={imageSrc}
            logoSrc={logoSrc}
            showNewsBadge={showNewsBadge}
            newsBadgeText={newsBadgeText}
          />
        </div>
      </div>
    </main>
  );
}
