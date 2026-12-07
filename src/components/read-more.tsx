"use client";

import { useId, useRef, type ReactNode } from "react";
import { Badge } from "./badge";

/**
 * "Read more" button and its dialog. The body (server-rendered) comes in as
 * children. Native <dialog>: traps focus, closes on Escape, returns focus.
 */
export function ReadMore({
  title,
  badge,
  meta,
  cover,
  children,
}: {
  title: string;
  badge?: string;
  meta?: string;
  cover?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function open() {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.scrollTop = 0;
    // Silent GIF-style demos loop while the dialog is open; videos with
    // sound wait for the reader to press play.
    dialog
      .querySelectorAll<HTMLVideoElement>("video[data-autoplay]")
      .forEach((v) => void v.play().catch(() => {}));
  }

  function onClose() {
    ref.current?.querySelectorAll("video").forEach((v) => v.pause());
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="w-fit text-left text-sm font-semibold text-text transition-colors group-hover:text-accent hover:text-accent"
      >
        Read more <span aria-hidden>→</span>
        <span className="sr-only">: {title}</span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClose={onClose}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) ref.current?.close();
        }}
        className="m-auto max-h-[90vh] w-[min(52rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface p-0 text-text backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="sticky top-3 z-10 mt-3 mr-3 -mb-[3.25rem] ml-auto flex size-10 items-center justify-center rounded-full border border-border bg-bg/90 text-2xl text-muted backdrop-blur hover:text-text"
        >
          <span aria-hidden>×</span>
        </button>
        {cover}
        <div className="flex flex-col gap-4 p-6 sm:p-10">
          {badge && <Badge>{badge}</Badge>}
          <h2
            id={titleId}
            className="font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          {meta && <p className="text-sm text-muted">{meta}</p>}
          {children}
        </div>
      </dialog>
    </>
  );
}
