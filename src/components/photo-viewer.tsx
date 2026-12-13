"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Media } from "./media";

type Photo = { src: string; alt: string; position?: string };

/**
 * A cropped photo that opens a full-size viewer when clicked. With more than
 * one photo the viewer pages through them: buttons, arrow keys or swipe.
 * Native <dialog>: traps focus, closes on Escape, returns focus.
 */
export function PhotoViewer({
  photos,
  title,
  sizes,
  className = "",
}: {
  photos: Photo[];
  title: string;
  sizes: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  if (photos.length === 0) return <Media title={title} sizes={sizes} className={className} />;

  const count = photos.length;
  const photo = photos[index];
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  function open() {
    setIndex(0);
    ref.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={count > 1 ? `View ${count} photos: ${title}` : `View photo: ${title}`}
        className="relative block w-full"
      >
        <Media image={photos[0]} title={title} sizes={sizes} className={className} />
        <span
          aria-hidden
          className="absolute right-3 bottom-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white opacity-90 backdrop-blur"
        >
          {count > 1 ? `1 / ${count}` : "⤢"}
        </span>
      </button>

      <dialog
        ref={ref}
        aria-label={`Photos: ${title}`}
        onClick={(e) => {
          // A click on the backdrop (or the empty area around the photo) closes it.
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop) ref.current?.close();
        }}
        onKeyDown={(e) => {
          if (count < 2) return;
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || count < 2) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-white backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        <div data-backdrop="1" className="flex h-full flex-col items-center justify-center gap-3 p-4 sm:p-8">
          <div data-backdrop="1" className="relative h-[80dvh] w-full max-w-6xl">
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 72rem) 72rem, 100vw"
              className="object-contain"
            />
          </div>
          <p className="max-w-3xl text-center text-sm text-white/80">
            {count > 1 && <span className="mr-2 font-semibold text-white">{index + 1} / {count}</span>}
            {photo.alt}
          </p>
        </div>

        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-2xl hover:bg-white/20"
        >
          <span aria-hidden>×</span>
        </button>
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl hover:bg-white/20 sm:left-6"
            >
              <span aria-hidden>‹</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl hover:bg-white/20 sm:right-6"
            >
              <span aria-hidden>›</span>
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
