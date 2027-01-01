import { ArrowUp, ArrowUpLeft, ExternalLink } from "lucide-react";
import type { ReferenceItem } from "@/lib/markdown";

interface BibliographySectionProps {
  references: ReferenceItem[];
}

export function BibliographySection({ references }: BibliographySectionProps) {
  const citedCount = references.filter((r) => r.citedInBody).length;

  return (
    <section
      id="nguon-trich-dan"
      aria-labelledby="nguon-trich-dan-heading"
      className="mt-16 border-t-2 border-border-strong pt-10"
    >
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h2
            id="nguon-trich-dan-heading"
            className="font-serif text-[1.7rem] font-medium text-burgundy sm:text-[1.9rem]"
          >
            Nguồn trích dẫn
          </h2>
          <p className="mt-1 font-sans text-xs text-muted-ink">
            {references.length} tài liệu tham khảo ({citedCount} nguồn trích dẫn
            trực tiếp trong bài)
          </p>
        </div>

        <a
          href="#top"
          className="no-print inline-flex min-h-[36px] items-center gap-1.5 font-sans text-xs text-slate-ink transition-colors hover:text-burgundy"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Về đầu bài</span>
        </a>
      </div>

      <ol className="space-y-2.5 font-sans text-[13px] leading-[1.65] text-slate-ink">
        {references.map((ref) => (
          <li
            key={ref.id}
            id={`ref-${ref.id}`}
            className="ref-item group flex items-baseline gap-3 px-2 py-1.5 transition-colors hover:bg-surface/65"
          >
            <span className="w-8 shrink-0 font-serif text-[13px] text-burgundy">
              [{ref.id}]
            </span>
            <div className="min-w-0 flex-1">
              <span className="text-ink">{ref.title}</span>
              {ref.url ? (
                <>
                  <span className="mx-1.5 text-muted-ink">·</span>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-1 [overflow-wrap:anywhere] text-slate-ink underline decoration-hairline underline-offset-2 transition-colors hover:text-burgundy hover:decoration-burgundy"
                  >
                    <span className="[overflow-wrap:anywhere]">
                      {ref.displayUrl || ref.url}
                    </span>
                    <ExternalLink
                      className="h-3 w-3 shrink-0 opacity-65"
                      aria-hidden="true"
                    />
                  </a>
                </>
              ) : null}

              {ref.citedInBody && ref.firstCiteAnchorId ? (
                <a
                  href={`#${ref.firstCiteAnchorId}`}
                  title={`Quay lại vị trí trích dẫn [${ref.id}] trong bài`}
                  className="no-print ml-2 inline-flex items-center gap-0.5 text-[11.5px] text-gold-ink underline-offset-2 transition-colors hover:text-burgundy hover:underline"
                >
                  <ArrowUpLeft className="h-3 w-3" aria-hidden="true" />
                  <span>Về đoạn trích</span>
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
