import type {
  InlineNode,
  ReferenceItem,
  ShortPrayerItem,
} from "@/lib/markdown";
import { InlineRenderer } from "@/components/essay/InlineRenderer";
import { MonasticCrossIcon } from "@/components/essay/OrnamentalDivider";
import { CopyPrayerButton } from "@/components/interactive/CopyPrayerButton";
import { CitationPopover } from "@/components/interactive/CitationPopover";

interface LiturgicalCalloutProps {
  variant: "suscipe" | "maxim" | "scripture";
  label: string;
  sourceNote?: string;
  inlines?: InlineNode[];
  quoteText?: string;
  scriptureRef?: { id: number; anchorId: string };
  copyText?: string;
  referencesById: Record<number, ReferenceItem>;
}

export function LiturgicalCallout({
  variant,
  label,
  sourceNote,
  inlines,
  quoteText,
  scriptureRef,
  copyText,
  referencesById,
}: LiturgicalCalloutProps) {
  if (variant === "suscipe") {
    return (
      <figure className="breviary-plate print-avoid-break my-10 px-6 py-8 sm:px-11 sm:py-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3.5">
          <div className="flex items-center gap-2.5">
            <MonasticCrossIcon className="h-4 w-4 text-burgundy" />
            <span className="font-serif text-[15px] italic text-burgundy">
              {label}
            </span>
          </div>
          {copyText ? (
            <CopyPrayerButton
              text={copyText}
              label="Sao chép lời kinh"
              copiedLabel="Đã sao chép lời kinh"
            />
          ) : null}
        </div>

        <blockquote className="font-serif text-[1.2em] italic leading-[1.9] text-ink">
          {inlines ? (
            <InlineRenderer nodes={inlines} referencesById={referencesById} />
          ) : (
            quoteText
          )}
        </blockquote>

        {sourceNote ? (
          <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-hairline/80 pt-3.5 font-sans text-xs text-slate-ink">
            <span>{sourceNote}</span>
            <span lang="la" className="font-serif text-[13px] italic text-gold-ink">
              Suscipere
            </span>
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (variant === "maxim") {
    return (
      <figure className="print-avoid-break my-6 border-l-2 border-burgundy py-1.5 pl-5 sm:pl-7">
        <blockquote className="font-serif text-[1.16em] italic leading-[1.68] text-burgundy">
          {inlines ? (
            <InlineRenderer nodes={inlines} referencesById={referencesById} />
          ) : (
            quoteText
          )}
        </blockquote>
        <figcaption className="mt-2 font-sans text-xs text-muted-ink">
          {label}
        </figcaption>
      </figure>
    );
  }

  // Open contemplative Scripture verse (Ac 3, 22 và 23)
  return (
    <figure className="print-avoid-break my-11 border-y border-hairline py-8 text-center sm:px-8">
      <div className="mb-3.5 flex items-center justify-center gap-3.5">
        <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
        <MonasticCrossIcon className="h-4 w-4 text-burgundy" />
        <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
      </div>
      <p className="mb-2 font-serif text-[14px] italic text-gold-ink">{label}</p>
      <blockquote className="mx-auto max-w-[44ch] font-serif text-[1.24em] italic leading-[1.78] text-ink">
        “{quoteText}”
      </blockquote>
      <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-2 font-sans text-xs text-slate-ink">
        <span>({sourceNote})</span>
        {scriptureRef ? (
          <CitationPopover
            id={scriptureRef.id}
            anchorId={scriptureRef.anchorId}
            reference={referencesById[scriptureRef.id]}
          />
        ) : null}
        {copyText ? (
          <span className="ml-2">
            <CopyPrayerButton
              text={copyText}
              label="Sao chép"
              copiedLabel="Đã chép"
              compact
            />
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}

interface ShortPrayerCardsProps {
  items: ShortPrayerItem[];
  referencesById: Record<number, ReferenceItem>;
}

export function ShortPrayerCards({
  items,
  referencesById,
}: ShortPrayerCardsProps) {
  return (
    <ol className="print-avoid-break my-8 divide-y divide-hairline border-y border-border-strong/70">
      {items.map((item, index) => (
        <li key={index} className="py-5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-base italic text-burgundy">
                {index + 1}.
              </span>
              <h4 className="font-serif text-[1.06rem] font-medium text-ink">
                {item.title}
              </h4>
            </div>
            {item.prayerQuote ? (
              <CopyPrayerButton
                text={item.prayerQuote}
                label="Sao chép"
                copiedLabel="Đã chép"
                compact
              />
            ) : null}
          </div>

          <div className="essay-prose mt-2.5 pl-6 !text-[0.95em] leading-[1.78] text-ink">
            {item.prayerQuote ? (
              <>
                {item.descriptionBefore.length > 0 ? (
                  <p className="!mb-2.5 text-slate-ink">
                    <InlineRenderer
                      nodes={item.descriptionBefore}
                      referencesById={referencesById}
                    />
                  </p>
                ) : null}
                <blockquote className="border-l border-gold/80 pl-4 font-serif italic text-ink">
                  “{item.prayerQuote}”
                  {item.trailingInlines.length > 0 ? (
                    <span className="not-italic">
                      <InlineRenderer
                        nodes={item.trailingInlines}
                        referencesById={referencesById}
                      />
                    </span>
                  ) : null}
                </blockquote>
              </>
            ) : (
              <p className="!mb-0">
                <InlineRenderer
                  nodes={item.descriptionBefore}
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
