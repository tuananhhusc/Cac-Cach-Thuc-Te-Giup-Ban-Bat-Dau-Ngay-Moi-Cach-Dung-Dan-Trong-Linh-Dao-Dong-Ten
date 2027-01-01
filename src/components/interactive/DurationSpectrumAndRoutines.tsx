"use client";

import { useId, useState } from "react";
import {
  MORNING_ROUTINES,
  PRACTICE_GROUPS,
  SPECTRUM_PRACTICES,
  SPECTRUM_SOURCES,
  type MorningRoutine,
  type PracticeGroup,
  type SpectrumPractice,
} from "@/data/ignatian-routines";

const MAX_MINUTES = 60;
const AXIS_TICKS = [0, 15, 30, 45, 60];

const GROUP_MARKER_SHAPE: Record<PracticeGroup, string> = {
  instant: "rounded-full",
  daily: "rotate-45",
  exercises: "rounded-[1px]",
};

function toPercent(minutes: number): number {
  return Math.min(100, Math.max(0, (minutes / MAX_MINUTES) * 100));
}

export function DurationSpectrumAndRoutines() {
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>(
    SPECTRUM_PRACTICES[2].id
  );
  const [activeRoutineId, setActiveRoutineId] =
    useState<MorningRoutine["id"]>("10m");

  const baseId = useId();
  const activePractice: SpectrumPractice =
    SPECTRUM_PRACTICES.find((p) => p.id === selectedPracticeId) ??
    SPECTRUM_PRACTICES[0];
  const activeRoutine: MorningRoutine =
    MORNING_ROUTINES.find((r) => r.id === activeRoutineId) ??
    MORNING_ROUTINES[0];

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) {
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % MORNING_ROUTINES.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + MORNING_ROUTINES.length) % MORNING_ROUTINES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = MORNING_ROUTINES.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const target = MORNING_ROUTINES[nextIndex];
    setActiveRoutineId(target.id);
    const nextBtn = document.getElementById(`${baseId}-tab-${target.id}`);
    nextBtn?.focus();
  }

  function handlePracticeKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next =
        SPECTRUM_PRACTICES[(currentIndex + 1) % SPECTRUM_PRACTICES.length];
      setSelectedPracticeId(next.id);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev =
        SPECTRUM_PRACTICES[
          (currentIndex - 1 + SPECTRUM_PRACTICES.length) %
            SPECTRUM_PRACTICES.length
        ];
      setSelectedPracticeId(prev.id);
    }
  }

  return (
    <figure className="book-plate print-avoid-break my-12 px-5 py-7 sm:px-8 sm:py-9">
      {/* Archival Plate Header */}
      <div className="border-b border-hairline pb-5">
        <p className="mb-1.5 font-serif text-[14px] italic text-gold-ink">
          Biểu đồ I. Phổ thời lượng và lộ trình buổi sáng
        </p>
        <h3 className="font-serif text-[1.42rem] font-medium leading-[1.28] text-ink sm:text-[1.62rem]">
          Thời Lượng Thực Hành Buổi Sáng Inhaxiô Linh Hoạt Từ 20 Giây Đến 60
          Phút
        </h3>

        {/* 3-Group Legend with Distinct Marker Shapes (Color + Shape Encoding) */}
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-xs text-slate-ink">
          {(Object.keys(PRACTICE_GROUPS) as PracticeGroup[]).map((groupKey) => {
            const group = PRACTICE_GROUPS[groupKey];
            return (
              <span key={groupKey} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 ${GROUP_MARKER_SHAPE[groupKey]}`}
                  style={{ backgroundColor: group.dotColorVar }}
                />
                <span className="text-ink">{group.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* LAYER 1: Horizontal Duration Spectrum (20s -> 60m) */}
      <div className="mt-5">
        <div
          className="divide-y divide-hairline/60"
          role="list"
          aria-label="Phổ thời lượng 8 thực hành buổi sáng Inhaxiô"
        >
          {SPECTRUM_PRACTICES.map((practice, idx) => {
            const group = PRACTICE_GROUPS[practice.group];
            const isSelected = practice.id === activePractice.id;
            const startPct = toPercent(practice.minMinutes);
            const endPct = toPercent(practice.maxMinutes);
            const isRange = practice.maxMinutes > practice.minMinutes;

            return (
              <div key={practice.id} role="listitem">
                <button
                  type="button"
                  onMouseEnter={() => setSelectedPracticeId(practice.id)}
                  onFocus={() => setSelectedPracticeId(practice.id)}
                  onClick={() => setSelectedPracticeId(practice.id)}
                  onKeyDown={(e) => handlePracticeKeyDown(e, idx)}
                  aria-pressed={isSelected}
                  className={`grid w-full cursor-pointer grid-cols-1 items-center gap-2 px-2.5 py-2.5 text-left transition-colors sm:grid-cols-[minmax(0,240px)_1fr] sm:gap-5 ${
                    isSelected
                      ? "bg-surface/90"
                      : "hover:bg-surface/45"
                  }`}
                >
                  {/* Practice Label */}
                  <div className="min-w-0 font-sans">
                    <span
                      className={`block text-[13px] leading-snug ${
                        isSelected
                          ? "font-medium text-burgundy"
                          : "text-ink"
                      }`}
                    >
                      {practice.name}
                    </span>
                    <span className="block font-serif text-[12px] italic leading-snug text-muted-ink">
                      {practice.subtitle}
                    </span>
                  </div>

                  {/* Spectrum Track */}
                  <div className="flex items-center gap-4">
                    <div className="relative h-6 flex-1">
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-hairline"
                      />

                      {AXIS_TICKS.map((tick) => (
                        <span
                          key={tick}
                          aria-hidden="true"
                          className="absolute top-1.5 bottom-1.5 w-px bg-hairline/75"
                          style={{ left: `${toPercent(tick)}%` }}
                        />
                      ))}

                      {isRange ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="absolute top-1/2 h-[5px] -translate-y-1/2"
                            style={{
                              left: `${startPct}%`,
                              width: `${Math.max(endPct - startPct, 2)}%`,
                              backgroundColor: group.dotColorVar,
                            }}
                          />
                          <span
                            aria-hidden="true"
                            className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border border-elevated ${GROUP_MARKER_SHAPE[practice.group]}`}
                            style={{
                              left: `${startPct}%`,
                              backgroundColor: group.dotColorVar,
                            }}
                          />
                          <span
                            aria-hidden="true"
                            className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border border-elevated ${GROUP_MARKER_SHAPE[practice.group]}`}
                            style={{
                              left: `${endPct}%`,
                              backgroundColor: group.dotColorVar,
                            }}
                          />
                        </>
                      ) : (
                        <span
                          aria-hidden="true"
                          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 border border-elevated transition-transform ${GROUP_MARKER_SHAPE[practice.group]} ${
                            isSelected ? "h-3 w-3 scale-110" : "h-2.5 w-2.5"
                          }`}
                          style={{
                            left: `${Math.max(startPct, 1)}%`,
                            backgroundColor: group.dotColorVar,
                          }}
                        />
                      )}
                    </div>

                    {/* Duration Column */}
                    <span className="w-[104px] shrink-0 text-right font-sans text-xs tabular-nums text-ink">
                      {practice.durationLabel}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* X-Axis Labels (Desktop) */}
        <div className="mt-2.5 hidden grid-cols-[minmax(0,240px)_1fr] items-center gap-5 border-t border-hairline px-2.5 pt-2 font-sans text-[11px] text-muted-ink sm:grid">
          <span className="text-right font-serif italic">
            Thời lượng (phút)
          </span>
          <div className="flex items-center gap-4">
            <div className="relative h-4 flex-1 tabular-nums">
              {AXIS_TICKS.map((tick) => (
                <span
                  key={tick}
                  className={`absolute whitespace-nowrap ${
                    tick === 60
                      ? "-translate-x-full"
                      : tick === 0
                        ? "translate-x-0"
                        : "-translate-x-1/2"
                  }`}
                  style={{ left: `${toPercent(tick)}%` }}
                >
                  {tick === 60 ? "60 phút" : tick}
                </span>
              ))}
            </div>
            <span className="w-[104px] shrink-0" />
          </div>
        </div>

        {/* X-Axis Labels (Mobile) */}
        <div className="mt-2 flex items-center gap-4 border-t border-hairline px-2.5 pt-2 font-sans text-[10.5px] tabular-nums text-muted-ink sm:hidden">
          <div className="relative h-4 flex-1">
            {AXIS_TICKS.map((tick) => (
              <span
                key={tick}
                className={`absolute whitespace-nowrap ${
                  tick === 60
                    ? "-translate-x-full"
                    : tick === 0
                      ? "translate-x-0"
                      : "-translate-x-1/2"
                }`}
                style={{ left: `${toPercent(tick)}%` }}
              >
                {tick === 60 ? "60p" : tick}
              </span>
            ))}
          </div>
          <span className="w-[104px] shrink-0 text-right font-serif italic">
            Thang phút
          </span>
        </div>

        {/* Quiet Archival Annotation Strip */}
        <div
          aria-live="polite"
          className="mt-5 border-l-2 border-burgundy/75 bg-surface/65 py-3 pl-4 pr-3 font-sans text-[12.5px] leading-[1.65]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-ink">
              <span className="font-serif text-[14px] font-medium text-burgundy">
                {activePractice.name}
              </span>
              <span className="mx-2 text-muted-ink">·</span>
              <span className="text-slate-ink">
                {activePractice.durationLabel}
              </span>
            </p>
            <a
              href={`#ref-${activePractice.sourceRefId}`}
              className="text-[11.5px] text-gold-ink underline-offset-2 hover:text-burgundy hover:underline"
            >
              {activePractice.sourceLabel} [{activePractice.sourceRefId}]
            </a>
          </div>
          <p className="mt-1 text-slate-ink">{activePractice.summary}</p>
        </div>
      </div>

      {/* LAYER 2: Monastic Horarium Routine Tabs (10m / 30m / 60m) */}
      <div className="mt-9 border-t border-border-strong/70 pt-7">
        <div className="flex flex-col gap-4">
          <div>
            <h4 className="font-serif text-[1.24rem] font-medium text-ink">
              Gợi ý ghép nối lộ trình theo quỹ thời gian
            </h4>
            <p className="mt-1 font-sans text-xs text-muted-ink">
              {activeRoutine.spiritualBasis}
            </p>
          </div>

          {/* Editorial Underline Tab Strip (zero SaaS pill box) */}
          <div
            role="tablist"
            aria-label="Chọn lộ trình cầu nguyện buổi sáng"
            className="grid w-full grid-cols-3 border-b border-hairline font-sans sm:flex sm:w-auto sm:gap-7"
          >
            {MORNING_ROUTINES.map((routine, index) => {
              const selected = routine.id === activeRoutine.id;
              return (
                <button
                  key={routine.id}
                  id={`${baseId}-tab-${routine.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${routine.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveRoutineId(routine.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`-mb-px min-h-[44px] cursor-pointer whitespace-nowrap border-b-2 px-1 py-2 text-center text-[13px] transition-colors active:opacity-75 sm:min-h-[40px] sm:px-0 sm:text-left ${
                    selected
                      ? "border-burgundy font-medium text-burgundy"
                      : "border-transparent text-slate-ink hover:border-border-strong hover:text-ink"
                  }`}
                >
                  <span className="sm:hidden">{routine.shortLabel}</span>
                  <span className="hidden sm:inline">{routine.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Monastic Horarium Ruled Ledger */}
        <div
          id={`${baseId}-panel-${activeRoutine.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeRoutine.id}`}
          className="mt-5"
        >
          <p className="mb-5 font-serif text-[1.02rem] italic leading-[1.68] text-slate-ink">
            {activeRoutine.subtitle}
          </p>

          <ol className="divide-y divide-hairline border-y border-hairline">
            {activeRoutine.steps.map((step) => (
              <li
                key={step.order}
                className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[168px_minmax(0,1fr)] sm:gap-6"
              >
                {/* Left Time-of-Day Horarium Column */}
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-[13px] italic tabular-nums text-gold-ink">
                      {step.order}.
                    </span>
                    <span className="font-sans text-xs font-medium text-ink">
                      {step.stage}
                    </span>
                  </div>
                  <p className="font-serif text-[13px] italic text-burgundy sm:mt-1 sm:pl-6">
                    {step.duration}
                  </p>
                </div>

                {/* Right Step Content */}
                <div className="min-w-0">
                  <p className="font-serif text-[1.02rem] font-medium text-ink">
                    {step.title}
                  </p>
                  <p className="mt-1 font-sans text-[13px] leading-[1.66] text-slate-ink">
                    {step.description}
                    {step.referenceNote ? (
                      <span className="ml-1.5 font-serif italic text-muted-ink">
                        ({step.referenceNote})
                      </span>
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Scholarly Caption & Sources */}
      <figcaption className="mt-6 pt-1 font-sans text-[12px] leading-[1.68] text-muted-ink">
        <p>
          Phổ thời lượng đối chiếu các thực hành buổi sáng trong truyền thống
          Dòng Tên từ ngắn gọn nhất đến chuyên sâu nhất (trên) và gợi ý ghép nối
          thành lộ trình thực tế theo quỹ thời gian cá nhân (dưới). Thay vì ép
          mình vào một khuôn mẫu cố định, linh đạo Inhaxiô ưu tiên sự đều đặn
          hằng ngày phù hợp với hoàn cảnh sống.
        </p>
        <p className="mt-2">
          <span className="text-slate-ink">Nguồn dữ liệu: </span>
          {SPECTRUM_SOURCES.map((src, i) => (
            <span key={src.refId}>
              <a
                href={`#ref-${src.refId}`}
                className="text-burgundy/90 underline-offset-2 hover:underline"
              >
                {src.label} [{src.refId}]
              </a>
              {i < SPECTRUM_SOURCES.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </figcaption>
    </figure>
  );
}
