"use client";
import Image from "next/image";
import { useState } from "react";
import { Images } from "lucide-react";
import { cn, toFa } from "@/lib/utils";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-surface-2">
        <Image key={images[i]} src={images[i]} alt={alt} fill priority sizes="(max-width: 1024px) 100vw, 760px" className="animate-fade-up object-cover" />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
          <Images className="h-4 w-4" /> {toFa(i + 1)} / {toFa(images.length)}
        </span>
      </div>
      {images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto">
          {images.map((src, idx) => (
            <button key={src} onClick={() => setI(idx)} aria-label={`تصویر ${idx + 1}`} className={cn("relative h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-2 transition md:h-20 md:w-28", idx === i ? "ring-brand" : "opacity-70 ring-transparent hover:opacity-100")}>
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
