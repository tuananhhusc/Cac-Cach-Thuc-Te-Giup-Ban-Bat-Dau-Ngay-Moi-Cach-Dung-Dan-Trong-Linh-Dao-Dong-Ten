import type { InlineNode, ReferenceItem } from "@/lib/markdown";
import { InlineRenderer } from "@/components/essay/InlineRenderer";

interface AcademicTableProps {
  caption: string;
  headers: InlineNode[][];
  rows: InlineNode[][][];
  referencesById: Record<number, ReferenceItem>;
}

export function AcademicTable({
  caption,
  headers,
  rows,
  referencesById,
}: AcademicTableProps) {
  return (
    <figure className="print-avoid-break my-11">
      <figcaption className="mb-3.5 font-serif text-[15px] italic text-slate-ink">
        {caption}
      </figcaption>

      {/* Desktop / Tablet: Classic Oxford Booktabs Table */}
      <div className="hidden overflow-x-auto border-y-2 border-y-border-strong bg-elevated md:block">
        <table className="w-full border-collapse text-left font-sans text-[13.5px] leading-[1.68]">
          <thead>
            <tr className="border-b border-border-strong bg-surface/65">
              {headers.map((headerCell, hIdx) => (
                <th
                  key={hIdx}
                  scope="col"
                  className="px-4 py-3.5 align-bottom font-serif text-[14.5px] font-medium text-burgundy"
                >
                  <InlineRenderer
                    nodes={headerCell}
                    referencesById={referencesById}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="transition-colors hover:bg-surface/40">
                {row.map((cell, cIdx) => {
                  const isRowHeader = cIdx === 0;
                  if (isRowHeader) {
                    return (
                      <th
                        key={cIdx}
                        scope="row"
                        className="w-[22%] px-4 py-4 align-top font-normal text-ink"
                      >
                        <InlineRenderer
                          nodes={cell}
                          referencesById={referencesById}
                        />
                      </th>
                    );
                  }
                  return (
                    <td
                      key={cIdx}
                      className="px-4 py-4 align-top text-ink/90"
                    >
                      <InlineRenderer
                        nodes={cell}
                        referencesById={referencesById}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: Ruled Vertical Archival Entries (zero horizontal scroll) */}
      <div className="divide-y divide-border-strong/70 border-y-2 border-border-strong md:hidden">
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="bg-elevated px-1 py-4">
            <div className="border-b border-hairline pb-2 font-serif text-[15.5px] font-medium text-burgundy">
              <InlineRenderer
                nodes={row[0] ?? []}
                referencesById={referencesById}
              />
            </div>

            <dl className="mt-3 space-y-3">
              {row.slice(1).map((cell, idx) => {
                const headerCell = headers[idx + 1] ?? [];
                return (
                  <div key={idx}>
                    <dt className="mb-1 font-serif text-[13px] italic text-gold-ink">
                      <InlineRenderer
                        nodes={headerCell}
                        referencesById={referencesById}
                      />
                    </dt>
                    <dd className="font-sans text-[13.5px] leading-[1.68] text-ink/90">
                      <InlineRenderer
                        nodes={cell}
                        referencesById={referencesById}
                      />
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    </figure>
  );
}
