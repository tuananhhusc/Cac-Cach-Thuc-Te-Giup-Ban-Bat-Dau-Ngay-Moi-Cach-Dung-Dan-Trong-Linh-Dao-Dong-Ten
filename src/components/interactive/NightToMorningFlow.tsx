"use client";

import { useState } from "react";
import { NIGHT_TO_MORNING_STEPS } from "@/data/ignatian-routines";

export function NightToMorningFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = NIGHT_TO_MORNING_STEPS[activeIndex];

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) {
    let next = idx;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % NIGHT_TO_MORNING_STEPS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next =
        (idx - 1 + NIGHT_TO_MORNING_STEPS.length) %
        NIGHT_TO_MORNING_STEPS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = NIGHT_TO_MORNING_STEPS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIndex(next);
  }

  return (
    <figure className="book-plate print-avoid-break my-12 px-5 py-7 sm:px-8 sm:py-9">
      {/* Archival Plate Header */}
      <div className="mb-7 border-b border-hairline pb-5">
        <p className="mb-1.5 font-serif text-[14px] italic text-gold-ink">
          Biểu đồ II. Sách Linh Thao [24 đến 30], [73 đến 76], [234]
        </p>
        <h3 className="font-serif text-[1.42rem] font-medium leading-[1.28] text-ink sm:text-[1.6rem]">
          Sơ Đồ 5 Nhịp Chuyển Giao Từ Đêm Sang Sáng Theo Linh Đạo Inhaxiô
        </h3>
      </div>

      {/* Responsive 5-Station Liturgical Progression */}
      <div
        role="tablist"
        aria-label="Năm nhịp chuyển giao từ đêm sang sáng"
        className="relative"
      >
        {/* Horizontal continuous hairline on Desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[15px] right-10 left-10 hidden h-px bg-border-strong lg:block"
        />

        {/* Vertical continuous hairline on Mobile / Tablet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-[15px] w-px bg-border-strong lg:hidden"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-4">
          {NIGHT_TO_MORNING_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.number}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="group relative flex min-h-[44px] cursor-pointer items-start gap-4 text-left active:opacity-80 lg:flex-col lg:items-stretch lg:gap-3.5"
              >
                {/* Archival Station Marker */}
                <div className="relative z-10 flex shrink-0 items-center lg:justify-start">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border font-serif text-[13px] italic transition-colors ${
                      isActive
                        ? "border-burgundy bg-burgundy text-[var(--on-accent-primary)]"
                        : "border-border-strong bg-elevated text-burgundy group-hover:border-burgundy"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Open Editorial Station Text (no boxed SaaS cards) */}
                <div
                  className={`flex-1 border-t-2 pt-3 transition-colors ${
                    isActive
                      ? "border-t-burgundy"
                      : "border-t-hairline group-hover:border-t-border-strong"
                  }`}
                >
                  <p className="font-serif text-[12px] italic text-gold-ink">
                    {step.phase}
                  </p>
                  <p
                    className={`mt-1 font-serif text-[1.02rem] font-medium leading-snug ${
                      isActive ? "text-burgundy" : "text-ink"
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="mt-1.5 font-sans text-[12px] leading-[1.58] text-slate-ink">
                    {step.shortSummary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Parallel Critical-Edition Commentary Panel */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-8 border-t border-border-strong/75 bg-surface/55 px-5 py-5 sm:px-6 sm:py-6"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-3">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-serif text-[1.08rem] font-medium text-burgundy">
              Nhịp {activeStep.number}. {activeStep.title}
            </span>
            <span className="font-serif text-[13px] italic text-gold-ink">
              ({activeStep.sourceTag})
            </span>
          </div>
          <span className="font-serif text-[13px] italic text-slate-ink">
            {activeStep.durationCue}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 font-sans text-[13px] leading-[1.7] sm:grid-cols-2 sm:gap-8">
          <div>
            <p className="mb-1.5 font-serif text-[14px] italic text-gold-ink">
              Chỉ dẫn nguyên bản của Thánh Inhaxiô
            </p>
            <p className="text-ink/90">{activeStep.ignatianOriginal}</p>
          </div>
          <div className="border-t border-hairline pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-7">
            <p className="mb-1.5 font-serif text-[14px] italic text-burgundy">
              Áp dụng giữa nhịp sống hôm nay
            </p>
            <p className="text-ink/90">{activeStep.modernPractice}</p>
          </div>
        </div>
      </div>

      <figcaption className="mt-5 font-sans text-[12px] leading-[1.65] text-muted-ink">
        Chọn từng nhịp (hoặc dùng phím mũi tên) để đối chiếu nguyên bản sách{" "}
        <em className="font-serif italic">Linh Thao</em> [24 đến 30], [73 đến
        76], [234] với cách thực hành cụ thể từ lúc lên giường đêm hôm trước cho
        đến khi bước vào công việc buổi sáng.
      </figcaption>
    </figure>
  );
}
