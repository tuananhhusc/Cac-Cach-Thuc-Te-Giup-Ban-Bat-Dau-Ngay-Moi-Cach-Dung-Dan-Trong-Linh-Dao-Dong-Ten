"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowDownRight, ExternalLink, X } from "lucide-react";
import type { ReferenceItem } from "@/lib/markdown";

interface CitationPopoverProps {
  id: number;
  anchorId: string;
  reference?: ReferenceItem;
}

type DesktopAlignment = "center" | "left" | "right";

export function CitationPopover({
  id,
  anchorId,
  reference,
}: CitationPopoverProps) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [align, setAlign] = useState<DesktopAlignment>("center");
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverId = useId();

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setPinned(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setPinned(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function updateSafeAlignment() {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    if (rect.left < 190) {
      setAlign("left");
    } else if (vw - rect.right < 190) {
      setAlign("right");
    } else {
      setAlign("center");
    }
  }

  function clearCloseTimer() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function handleMouseEnter() {
    if (window.matchMedia("(hover: none)").matches) return;
    clearCloseTimer();
    updateSafeAlignment();
    setOpen(true);
  }

  function handleMouseLeave() {
    if (pinned) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 180);
  }

  function handleClick() {
    clearCloseTimer();
    if (pinned && open) {
      setPinned(false);
      setOpen(false);
    } else {
      updateSafeAlignment();
      setPinned(true);
      setOpen(true);
    }
  }

  const desktopPositionClass =
    align === "left"
      ? "sm:left-0 sm:translate-x-0"
      : align === "right"
        ? "sm:right-0 sm:left-auto sm:translate-x-0"
        : "sm:left-1/2 sm:-translate-x-1/2";

  return (
    <span
      ref={containerRef}
      id={anchorId}
      className="relative inline-block align-baseline"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <sup className="ml-[1px] font-sans text-[0.72em] font-medium leading-none">
        <button
          ref={triggerRef}
          type="button"
          onClick={handleClick}
          aria-expanded={open}
          aria-controls={popoverId}
          aria-label={`Xem nguồn trích dẫn số ${id}`}
          className="cursor-pointer px-0.5 py-0.5 tabular-nums text-burgundy transition-colors hover:bg-[var(--accent-primary-soft)] focus-visible:bg-[var(--accent-primary-soft)] active:opacity-70"
        >
          [{id}]
        </button>
      </sup>

      {open ? (
        <>
          {/* Mobile tap-away scrim */}
          <span
            aria-hidden="true"
            onClick={() => {
              setOpen(false);
              setPinned(false);
            }}
            className="no-print fixed inset-0 z-40 bg-black/30 sm:hidden"
          />

          {/* Mobile: bottom archival sheet (never clipped) | Desktop: viewport-safe floating card */}
          <span
            id={popoverId}
            role="dialog"
            aria-label={`Nguồn trích dẫn ${id}`}
            className={`no-print fixed inset-x-0 bottom-0 z-50 block border-t-2 border-burgundy bg-elevated px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-left font-sans text-[13px] leading-[1.6] text-ink shadow-xl sm:absolute sm:inset-x-auto sm:bottom-full sm:mb-2.5 sm:w-[20.5rem] sm:border sm:border-border-strong sm:p-4 sm:text-xs sm:shadow-md ${desktopPositionClass}`}
          >
            <span className="mb-2 flex items-center justify-between gap-2 border-b border-hairline pb-2">
              <span className="font-serif text-[13.5px] italic text-gold-ink">
                Nguồn trích dẫn [{id}]
              </span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setPinned(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Đóng chú thích nguồn"
                className="flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center text-muted-ink transition-colors hover:text-ink sm:min-h-[24px] sm:min-w-[24px]"
              >
                <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </button>
            </span>

            <span className="block text-ink">
              {reference?.title ?? `Tài liệu tham khảo số ${id}`}
            </span>

            {reference?.displayUrl ? (
              <span className="mt-1 block truncate text-[11.5px] text-muted-ink">
                {reference.displayUrl}
              </span>
            ) : null}

            <span className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-hairline/70 pt-2.5">
              <a
                href={`#ref-${id}`}
                onClick={() => {
                  setOpen(false);
                  setPinned(false);
                }}
                className="inline-flex min-h-[36px] items-center gap-1 font-medium text-burgundy transition-colors hover:underline sm:min-h-0"
              >
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tới thư mục [{id}]</span>
              </a>

              {reference?.url ? (
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 text-slate-ink transition-colors hover:text-burgundy hover:underline sm:min-h-0"
                >
                  <span>Mở liên kết</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </span>
          </span>
        </>
      ) : null}
    </span>
  );
}
