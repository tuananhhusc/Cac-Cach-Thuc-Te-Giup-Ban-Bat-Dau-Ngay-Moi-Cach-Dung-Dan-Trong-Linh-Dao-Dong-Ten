import type { InlineNode, ReferenceItem } from "@/lib/markdown";
import { CitationPopover } from "@/components/interactive/CitationPopover";

interface InlineRendererProps {
  nodes: InlineNode[];
  referencesById: Record<number, ReferenceItem>;
}

export function InlineRenderer({
  nodes,
  referencesById,
}: InlineRendererProps) {
  return (
    <>
      {nodes.map((node, idx) => {
        if (node.type === "text") {
          return <span key={idx}>{node.value}</span>;
        }

        if (node.type === "strong") {
          return (
            <strong key={idx} className="font-semibold text-ink">
              <InlineRenderer
                nodes={node.children}
                referencesById={referencesById}
              />
            </strong>
          );
        }

        if (node.type === "emphasis") {
          const termClass =
            node.termStyle === "latin"
              ? "latin-term"
              : node.termStyle === "theological"
                ? "theological-term"
                : "italic";

          return (
            <em key={idx} className={termClass}>
              <InlineRenderer
                nodes={node.children}
                referencesById={referencesById}
              />
            </em>
          );
        }

        if (node.type === "link") {
          return (
            <a
              key={idx}
              href={node.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gold/60 underline-offset-4 transition-colors hover:text-burgundy hover:decoration-burgundy"
            >
              <InlineRenderer
                nodes={node.children}
                referencesById={referencesById}
              />
            </a>
          );
        }

        if (node.type === "citation") {
          const ref = referencesById[node.id];
          return (
            <CitationPopover
              key={`${node.anchorId}-${idx}`}
              id={node.id}
              anchorId={node.anchorId}
              reference={ref}
            />
          );
        }

        return null;
      })}
    </>
  );
}
