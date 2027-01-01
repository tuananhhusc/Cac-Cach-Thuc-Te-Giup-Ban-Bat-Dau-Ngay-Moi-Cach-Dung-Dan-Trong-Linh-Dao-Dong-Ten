"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check, Moon, Printer, Share2, Sun } from "lucide-react";
import { copyToClipboard } from "@/lib/clipboard";

type ThemeMode = "light" | "dark";
type FontSizeMode = "sm" | "md" | "lg";

const PREFS_EVENT = "ignatian-prefs-change";

function subscribePrefs(callback: () => void) {
  window.addEventListener(PREFS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PREFS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getFontSizeSnapshot(): FontSizeMode {
  const attr = document.documentElement.getAttribute("data-font-size");
  if (attr === "sm" || attr === "lg") return attr;
  return "md";
}

interface ReadingBarProps {
  shortTitle?: string;
  essayTitle?: string;
}

const FONT_OPTIONS: Array<{ id: FontSizeMode; label: string; title: string }> =
  [
    { id: "sm", label: "Nhỏ", title: "Cỡ chữ nhỏ (17px)" },
    { id: "md", label: "Vừa", title: "Cỡ chữ mặc định (18.5px)" },
    { id: "lg", label: "Lớn", title: "Cỡ chữ lớn (20.5px)" },
  ];

export function ReadingBar({
  shortTitle = "Chuyên khảo Linh đạo Dòng Tên",
  essayTitle = "Các Cách Thực Tế Giúp Bạn Bắt Đầu Ngày Mới Cách Đúng Đắn Trong Linh Đạo Dòng Tên",
}: ReadingBarProps) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const theme = useSyncExternalStore(
    subscribePrefs,
    getThemeSnapshot,
    () => "light" as ThemeMode
  );

  const fontSize = useSyncExternalStore(
    subscribePrefs,
    getFontSizeSnapshot,
    () => "md" as FontSizeMode
  );

  useEffect(() => {
    let rafId = 0;

    function updateProgress() {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;
      setProgress(pct);
      setScrolled(scrollTop > 120);
    }

    function onScroll() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    }

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function toggleTheme() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ignatian-theme", next);
    } catch {
      // Ignore storage access errors in restricted modes
    }
    window.dispatchEvent(new Event(PREFS_EVENT));
  }

  function changeFontSize(next: FontSizeMode) {
    document.documentElement.setAttribute("data-font-size", next);
    try {
      localStorage.setItem("ignatian-font-size", next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(PREFS_EVENT));
  }

  async function handleShare() {
    const shareUrl = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({
          title: essayTitle,
          text: "Chuyên khảo thực hành khởi đầu ngày mới theo sách Linh Thao và truyền thống Dòng Tên.",
          url: shareUrl,
        });
        return;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
    }

    const ok = await copyToClipboard(shareUrl);
    setShareCopied(ok);
    if (ok) {
      window.setTimeout(() => setShareCopied(false), 2400);
    }
  }

  return (
    <div className="no-print sticky top-0 z-40 border-b border-hairline/85 bg-canvas/94 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      {/* 2px GPU-Composited Deep Jesuit Burgundy Reading Thread (zero layout reflow) */}
      <div
        role="progressbar"
        aria-label="Tiến độ đọc bài"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="h-[2px] w-full overflow-hidden bg-hairline/40"
      >
        <div
          className="h-full w-full origin-left bg-burgundy will-change-transform"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      <div className="mx-auto flex h-12 max-w-[1180px] items-center justify-between gap-2 px-4 sm:h-11 sm:gap-3 sm:px-6 lg:px-8">
        {/* Left Running Head */}
        <a
          href="#top"
          className="flex min-h-[44px] min-w-0 items-center gap-2 font-serif text-[13.5px] italic text-slate-ink transition-colors hover:text-burgundy active:opacity-75 sm:min-h-[36px]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-burgundy"
          >
            <path
              d="M12 2.5V21.5M6.5 8.5H17.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </svg>
          <span
            className={`truncate transition-opacity duration-200 ${
              scrolled ? "opacity-100" : "opacity-80"
            }`}
          >
            {shortTitle}
          </span>
          <span className="hidden font-sans text-[11px] not-italic tabular-nums text-muted-ink sm:inline">
            ({Math.round(progress)}%)
          </span>
        </a>

        {/* Right Whisper-Quiet Typographic Controls */}
        <div className="flex shrink-0 items-center gap-1 font-sans text-xs sm:gap-3.5">
          {/* Font Size Inline Selector */}
          <div
            role="group"
            aria-label="Điều chỉnh cỡ chữ bài đọc"
            className="inline-flex items-center gap-0.5 sm:gap-1"
          >
            {FONT_OPTIONS.map((opt) => {
              const active = fontSize === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => changeFontSize(opt.id)}
                  title={opt.title}
                  aria-pressed={active}
                  className={`min-h-[44px] min-w-[34px] cursor-pointer px-1.5 text-[11.5px] transition-colors active:opacity-70 sm:min-h-[34px] sm:min-w-0 sm:px-1.5 ${
                    active
                      ? "border-b-[1.5px] border-burgundy font-medium text-burgundy"
                      : "text-muted-ink hover:text-ink"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <span aria-hidden="true" className="h-3.5 w-px bg-hairline" />

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Chuyển sang chế độ Giấy da ban ngày"
                : "Chuyển sang chế độ Đêm khuya"
            }
            title={
              theme === "dark"
                ? "Chế độ Giấy da ban ngày (Light Mode)"
                : "Chế độ Đọc sáng sớm hoặc Đêm khuya (Dark Mode)"
            }
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 text-slate-ink transition-colors hover:text-burgundy active:opacity-70 sm:min-h-[34px] sm:min-w-[34px]"
          >
            {theme === "dark" ? (
              <Sun
                className="h-4 w-4 text-gold sm:h-3.5 sm:w-3.5"
                aria-hidden="true"
              />
            ) : (
              <Moon
                className="h-4 w-4 text-burgundy sm:h-3.5 sm:w-3.5"
                aria-hidden="true"
              />
            )}
            <span className="hidden md:inline">
              {theme === "dark" ? "Giấy da" : "Đêm khuya"}
            </span>
          </button>

          <span aria-hidden="true" className="h-3.5 w-px bg-hairline" />

          {/* Share Link (Native Mobile Share Sheet + Clipboard Fallback) */}
          <button
            type="button"
            onClick={handleShare}
            aria-live="polite"
            aria-label={
              shareCopied ? "Đã sao chép liên kết bài viết" : "Chia sẻ bài viết"
            }
            title={shareCopied ? "Đã sao chép liên kết" : "Chia sẻ bài viết"}
            className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 transition-colors active:opacity-70 sm:min-h-[34px] sm:min-w-[34px] ${
              shareCopied
                ? "font-medium text-burgundy"
                : "text-slate-ink hover:text-burgundy"
            }`}
          >
            {shareCopied ? (
              <Check className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            ) : (
              <Share2
                className="h-4 w-4 sm:h-3.5 sm:w-3.5"
                aria-hidden="true"
              />
            )}
            <span className="hidden lg:inline">
              {shareCopied ? "Đã chép link" : "Chia sẻ"}
            </span>
          </button>

          {/* Print / PDF (visible on tablet/desktop where printing is standard) */}
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-hairline sm:inline-block"
          />
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="In bài viết hoặc xuất PDF học thuật"
            title="In hoặc xuất PDF học thuật"
            className="hidden min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center gap-1.5 text-slate-ink transition-colors hover:text-burgundy active:opacity-70 sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">In ấn</span>
          </button>
        </div>
      </div>
    </div>
  );
}
