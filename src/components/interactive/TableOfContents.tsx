"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ChevronDown, List, X } from "lucide-react";
import type { TocItem } from "@/lib/markdown";

interface TableOfContentsProps {
  items: TocItem[];
  variant: "desktop" | "mobile";
}

export function TableOfContents({ items, variant }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showFloatingBar, setShowFloatingBar] = useState(false);

  useEffect(() => {
    const headingElements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headingElements.length === 0) return;

    let rafId = 0;

    function computeActiveHeading() {
      rafId = 0;
      const activationOffset = 140;

      if (variant === "mobile") {
        setShowFloatingBar(window.scrollY > 280);
      }

      const scrolledToBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (scrolledToBottom) {
        setActiveId(headingElements[headingElements.length - 1].id);
        return;
      }

      let currentId = headingElements[0].id;
      for (const el of headingElements) {
        if (el.getBoundingClientRect().top <= activationOffset) {
          currentId = el.id;
        } else {
          break;
        }
      }
      setActiveId(currentId);
    }

    function scheduleUpdate() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeActiveHeading);
      }
    }

    const observer = new IntersectionObserver(scheduleUpdate, {
      rootMargin: "-10% 0px -65% 0px",
      threshold: 0,
    });
    for (const el of headingElements) {
      observer.observe(el);
    }

    computeActiveHeading();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [items, variant]);

  useEffect(() => {
    if (!drawerOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const activeItem = items.find((i) => i.id === activeId) ?? items[0];

  if (variant === "mobile") {
    return (
      <>
        {/* Top Inline Collapsible TOC */}
        <div className="no-print mb-7 border-y border-hairline bg-canvas lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <List
                className="h-4 w-4 shrink-0 text-burgundy"
                aria-hidden="true"
              />
              <span className="shrink-0 whitespace-nowrap font-serif text-[14px] italic text-burgundy">
                Mục lục
              </span>
              <span className="truncate font-sans text-xs text-slate-ink">
                {activeItem?.text}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-slate-ink transition-transform duration-200 ${
                mobileOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileOpen ? (
            <nav
              aria-label="Mục lục bài viết"
              className="border-t border-hairline py-3"
            >
              <ul className="space-y-1 font-sans text-xs">
                {items.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className={`block py-2 pr-2 transition-colors ${
                          item.level === 3 ? "pl-6" : "pl-3"
                        } ${
                          isActive
                            ? "border-l-2 border-burgundy font-medium text-burgundy"
                            : "border-l-2 border-transparent text-slate-ink hover:text-ink"
                        }`}
                      >
                        {item.romanNumeral ? (
                          <span className="mr-1.5 font-serif text-[12px] italic text-gold-ink">
                            {item.romanNumeral}.
                          </span>
                        ) : null}
                        {item.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ) : null}
        </div>

        {/* Floating Mobile Quick-Navigation Bar (appears smoothly after scrolling past header) */}
        {showFloatingBar ? (
          <div className="no-print fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex items-center justify-between gap-2 border border-border-strong bg-elevated/95 px-2 shadow-md backdrop-blur-md lg:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-label="Mở mục lục nhanh"
              className="flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center gap-2.5 px-2 text-left active:opacity-75"
            >
              <List
                className="h-4 w-4 shrink-0 text-burgundy"
                aria-hidden="true"
              />
              <span className="shrink-0 font-serif text-[13.5px] italic text-burgundy">
                Mục lục
              </span>
              <span className="truncate font-sans text-xs text-slate-ink">
                {activeItem?.text}
              </span>
            </button>

            <span aria-hidden="true" className="h-5 w-px bg-hairline" />

            <a
              href="#top"
              aria-label="Về đầu bài viết"
              title="Về đầu bài"
              className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center text-slate-ink transition-colors hover:text-burgundy active:opacity-75"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : null}

        {/* Bottom-Docked Archival TOC Drawer on Mobile */}
        {drawerOpen ? (
          <div className="no-print fixed inset-0 z-50 lg:hidden">
            <div
              aria-hidden="true"
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/35"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Mục lục chuyên khảo"
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[75dvh] flex-col border-t-2 border-burgundy bg-elevated shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
                <span className="font-serif text-[16px] italic text-burgundy">
                  Mục lục chuyên khảo
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Đóng mục lục"
                  className="flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center text-slate-ink hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <nav
                aria-label="Điều hướng chương mục"
                className="overflow-y-auto px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
              >
                <ul className="space-y-1 font-sans text-[13px]">
                  {items.map((item) => {
                    const isActive = item.id === activeId;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setDrawerOpen(false)}
                          aria-current={isActive ? "location" : undefined}
                          className={`block min-h-[42px] py-2.5 pr-3 transition-colors ${
                            item.level === 3 ? "pl-7 text-[12.5px]" : "pl-3.5"
                          } ${
                            isActive
                              ? "border-l-2 border-burgundy bg-[var(--accent-primary-soft)] font-medium text-burgundy"
                              : "border-l-2 border-transparent text-slate-ink hover:text-ink"
                          }`}
                        >
                          {item.romanNumeral ? (
                            <span className="mr-1.5 font-serif text-[12.5px] italic text-gold-ink">
                              {item.romanNumeral}.
                            </span>
                          ) : null}
                          {item.text}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>
        ) : null}
      </>
    );
  }

  return (
    <nav aria-label="Mục lục học thuật" className="no-print pb-6">
      <p className="mb-3.5 font-serif text-[15px] italic text-burgundy">
        Mục lục
      </p>

      <ul className="space-y-1 border-l border-hairline font-sans text-[12.5px] leading-[1.5]">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px block border-l-2 py-1.5 transition-colors ${
                  item.level === 3 ? "pl-5 text-[12px]" : "pl-3.5"
                } ${
                  isActive
                    ? "border-burgundy font-medium text-burgundy"
                    : "border-transparent text-slate-ink hover:border-border-strong hover:text-ink"
                }`}
              >
                {item.romanNumeral ? (
                  <span
                    className={`mr-1.5 font-serif text-[12px] italic ${
                      isActive ? "text-burgundy" : "text-gold-ink"
                    }`}
                  >
                    {item.romanNumeral}.
                  </span>
                ) : null}
                <span>{item.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
