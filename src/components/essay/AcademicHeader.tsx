import { JesuitSealEmblem } from "@/components/essay/OrnamentalDivider";

interface AcademicHeaderProps {
  title: string;
  wordCount: number;
  readingTimeMinutes: number;
  referenceCount: number;
  sectionCount: number;
}

export function AcademicHeader({
  title,
  wordCount,
  readingTimeMinutes,
  referenceCount,
  sectionCount,
}: AcademicHeaderProps) {
  const formattedWords = new Intl.NumberFormat("vi-VN").format(wordCount);

  return (
    <header className="book-rule-double-top mb-7 w-full border-b border-hairline pb-6 pt-5">
      {/* Archival Folio Rubric & Jesuit Seal */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <JesuitSealEmblem className="h-10 w-10 shrink-0 text-gold" />
          <div>
            <p className="font-serif text-[14.5px] italic leading-snug text-burgundy">
              Nghiên cứu linh đạo truyền thống Dòng Tên
            </p>
            <p
              lang="la"
              className="mt-0.5 font-serif text-xs italic tracking-[0.12em] text-muted-ink"
            >
              Ad Majorem Dei Gloriam
            </p>
          </div>
        </div>

        <p className="hidden font-sans text-xs text-muted-ink sm:block">
          Khoảng {readingTimeMinutes} phút đọc · {formattedWords} từ ·{" "}
          {referenceCount} nguồn trích dẫn
        </p>
      </div>

      {/* Monumental Monograph Title */}
      <h1 className="font-serif text-[1.95rem] font-medium leading-[1.16] tracking-[-0.02em] text-ink sm:text-[2.45rem] lg:text-[2.75rem]">
        {title}
      </h1>

      {/* Editorial Deck */}
      <p className="mt-3.5 max-w-[76ch] font-serif text-[1.08rem] italic leading-[1.6] text-slate-ink">
        Chuyên khảo thực hành khởi đầu ngày mới theo sách{" "}
        <span className="not-italic text-ink">Linh Thao</span> của Thánh Inhaxiô
        Loyola và truyền thống mục vụ Dòng Tên.
      </p>

      {/* Mobile-only compact colophon line */}
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-hairline pt-3 font-sans text-xs text-slate-ink sm:hidden">
        <p>
          Khoảng {readingTimeMinutes} phút đọc, {formattedWords} từ
        </p>
        <p className="text-muted-ink">
          {sectionCount} phần, {referenceCount} nguồn
        </p>
      </div>
    </header>
  );
}
