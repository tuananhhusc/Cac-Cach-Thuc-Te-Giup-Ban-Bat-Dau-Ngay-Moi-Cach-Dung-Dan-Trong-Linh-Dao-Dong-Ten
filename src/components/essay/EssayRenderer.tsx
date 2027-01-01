import type { EssayBlock, ReferenceItem } from "@/lib/markdown";
import { InlineRenderer } from "@/components/essay/InlineRenderer";
import {
  LiturgicalCallout,
  ShortPrayerCards,
} from "@/components/essay/LiturgicalCallout";
import { AcademicTable } from "@/components/essay/AcademicTable";
import { OrnamentalDivider } from "@/components/essay/OrnamentalDivider";
import { DurationSpectrumAndRoutines } from "@/components/interactive/DurationSpectrumAndRoutines";
import { NightToMorningFlow } from "@/components/interactive/NightToMorningFlow";

interface EssayRendererProps {
  blocks: EssayBlock[];
  referencesById: Record<number, ReferenceItem>;
}

export function EssayRenderer({ blocks, referencesById }: EssayRendererProps) {
  return (
    <div className="essay-prose">
      {blocks.map((block, index) => {
        if (block.type === "intro-paragraph") {
          const isOpening = block.index === 0;
          return (
            <p
              key={index}
              className={
                isOpening
                  ? "essay-drop-cap text-[1.03em] leading-[1.82] text-ink"
                  : "text-ink"
              }
            >
              <InlineRenderer
                nodes={block.inlines}
                referencesById={referencesById}
              />
            </p>
          );
        }

        if (block.type === "heading") {
          if (block.level === 2) {
            return (
              <div key={block.id} className="mt-10">
                <OrnamentalDivider variant="chapter" className="my-7" />
                {block.romanNumeral ? (
                  <p className="mb-1 font-serif text-[14px] italic text-gold-ink">
                    Phần {block.romanNumeral}
                  </p>
                ) : null}
                <h2
                  id={block.id}
                  className="mb-4 font-serif text-[1.65rem] font-medium leading-[1.24] tracking-[-0.015em] text-burgundy sm:text-[1.9rem]"
                >
                  {block.text}
                </h2>
              </div>
            );
          }

          return (
            <h3
              key={block.id}
              id={block.id}
              className="mb-3.5 mt-8 border-l-2 border-gold/75 pl-4 font-serif text-[1.3rem] font-medium leading-[1.32] text-ink sm:text-[1.42rem]"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "paragraph") {
          return (
            <p key={index}>
              <InlineRenderer
                nodes={block.inlines}
                referencesById={referencesById}
              />
            </p>
          );
        }

        if (block.type === "paragraph-with-scripture") {
          return (
            <div key={index}>
              <p>
                <InlineRenderer
                  nodes={block.beforeInlines}
                  referencesById={referencesById}
                />
              </p>
              <LiturgicalCallout
                variant="scripture"
                label="Lời Chúa · Tín thác mỗi sớm mai"
                sourceNote={block.scriptureCitation}
                quoteText={block.scriptureQuote}
                scriptureRef={block.scriptureRef}
                copyText={`“${block.scriptureQuote}” (${block.scriptureCitation})`}
                referencesById={referencesById}
              />
              {block.afterInlines.length > 0 ? (
                <p>
                  <InlineRenderer
                    nodes={block.afterInlines}
                    referencesById={referencesById}
                  />
                </p>
              ) : null}
            </div>
          );
        }

        if (block.type === "ordered-steps") {
          return (
            <ol
              key={index}
              className="my-6 divide-y divide-hairline/70 border-y border-hairline"
            >
              {block.items.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[1.85rem_minmax(0,1fr)] gap-3 py-4 sm:grid-cols-[2.25rem_minmax(0,1fr)]"
                >
                  <span
                    aria-hidden="true"
                    className="pt-0.5 font-serif text-[1.25em] italic leading-none text-burgundy"
                  >
                    {step.number}.
                  </span>

                  <div className="min-w-0">
                    {step.maximCallout ? (
                      <div>
                        {step.beforeMaxim && step.beforeMaxim.length > 0 ? (
                          <p className="!mb-3">
                            <InlineRenderer
                              nodes={step.beforeMaxim}
                              referencesById={referencesById}
                            />
                          </p>
                        ) : null}

                        <LiturgicalCallout
                          variant="maxim"
                          label="Châm ngôn kỷ luật buổi tối"
                          inlines={step.maximCallout.quote}
                          referencesById={referencesById}
                        />

                        {step.afterMaxim && step.afterMaxim.length > 0 ? (
                          <p className="!mb-0">
                            <InlineRenderer
                              nodes={step.afterMaxim}
                              referencesById={referencesById}
                            />
                          </p>
                        ) : null}
                      </div>
                    ) : (
                      <p className="!mb-0">
                        <InlineRenderer
                          nodes={step.inlines}
                          referencesById={referencesById}
                        />
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "short-prayers") {
          return (
            <ShortPrayerCards
              key={index}
              items={block.items}
              referencesById={referencesById}
            />
          );
        }

        if (block.type === "liturgical-callout") {
          return (
            <LiturgicalCallout
              key={index}
              variant={block.variant}
              label={block.label}
              sourceNote={block.sourceNote}
              inlines={block.inlines}
              copyText={block.copyText}
              referencesById={referencesById}
            />
          );
        }

        if (block.type === "interactive-spectrum") {
          return <DurationSpectrumAndRoutines key={index} />;
        }

        if (block.type === "interactive-flow") {
          return <NightToMorningFlow key={index} />;
        }

        if (block.type === "table") {
          return (
            <AcademicTable
              key={index}
              caption={block.caption}
              headers={block.headers}
              rows={block.rows}
              referencesById={referencesById}
            />
          );
        }

        if (block.type === "unordered-list") {
          return (
            <ul key={index} className="my-5 list-disc space-y-2 pl-6">
              {block.items.map((item, iIdx) => (
                <li key={iIdx}>
                  <InlineRenderer
                    nodes={item}
                    referencesById={referencesById}
                  />
                </li>
              ))}
            </ul>
          );
        }

        return null;
      })}
    </div>
  );
}
