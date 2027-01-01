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
    <header className="book-rule-double-top mb-11 max-w-[68ch] border-b border-hairline pb-9 pt-7">
      {/* Archival Folio Rubric & Jesuit Seal */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <JesuitSealEmblem className="h-11 w-11 shrink-0 text-gold" />
          <div>
            <p className="font-serif text-[15px] italic leading-snug text-burgundy">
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
      </div>

      {/* Monumental Monograph Title */}
      <h1 className="font-serif text-[2.05rem] font-medium leading-[1.16] tracking-[-0.02em] text-ink sm:text-[2.6rem] lg:text-[2.9rem]">
        {title}
      </h1>

      {/* Editorial Deck */}
      <p className="mt-5 max-w-[58ch] font-serif text-[1.12rem] italic leading-[1.68] text-slate-ink">
        Chuyên khảo thực hành khởi đầu ngày mới theo sách{" "}
        <span className="not-italic text-ink">Linh Thao</span> của Thánh Inhaxiô
        Loyola và truyền thống mục vụ Dòng Tên.
      </p>

      {/* Quiet Colophon Metadata Line (pure typography, zero icon clutter) */}
      <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-hairline pt-4 font-sans text-[12.5px] text-slate-ink">
        <p>
          Khoảng {readingTimeMinutes} phút đọc, {formattedWords} từ
        </p>
        <p className="text-muted-ink">
          {sectionCount} phần nghiên cứu, {referenceCount} nguồn trích dẫn
        </p>
      </div>
    </header>
  );
}
