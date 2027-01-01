import { getParsedEssay } from "@/lib/markdown";
import {
  getSiteUrl,
  SITE_AUTHOR,
  SITE_DESCRIPTION,
  SITE_SHORT_TITLE,
} from "@/lib/site";
import { ReadingBar } from "@/components/interactive/ReadingBar";
import { TableOfContents } from "@/components/interactive/TableOfContents";
import { AcademicHeader } from "@/components/essay/AcademicHeader";
import { EssayRenderer } from "@/components/essay/EssayRenderer";
import { BibliographySection } from "@/components/essay/BibliographySection";
import { OrnamentalDivider } from "@/components/essay/OrnamentalDivider";

export default function HomePage() {
  const essay = getParsedEssay();
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: essay.title,
    name: essay.title,
    description: SITE_DESCRIPTION,
    inLanguage: "vi-VN",
    url: siteUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": siteUrl,
    },
    image: `${siteUrl}/og-image.png`,
    author: {
      "@type": "Organization",
      name: SITE_AUTHOR,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_SHORT_TITLE,
    },
    wordCount: essay.wordCount,
    timeRequired: `PT${essay.readingTimeMinutes}M`,
    about: [
      { "@type": "Thing", name: "Linh đạo Dòng Tên" },
      { "@type": "Thing", name: "Sách Linh Thao của Thánh Inhaxiô Loyola" },
      { "@type": "Thing", name: "Kinh Dâng Ngày và Kinh Dâng Hiến Suscipe" },
      { "@type": "Thing", name: "Phút Hồi Tâm và Xét Mình Riêng" },
    ],
    citation: essay.references
      .filter((r) => r.citedInBody && r.url)
      .map((r) => `${r.title} (${r.url})`),
  };

  return (
    <div id="top" className="min-h-dvh bg-canvas text-ink">
      {/* Structured Data (JSON-LD) for Google Search & Academic Indexing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* WCAG 2.2 Skip Link for Keyboard & Screen Reader Users */}
      <a
        href="#noi-dung-chinh"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:border focus:border-burgundy focus:bg-elevated focus:px-4 focus:py-2.5 focus:font-sans focus:text-xs focus:font-medium focus:text-burgundy focus:shadow-md"
      >
        Chuyển tới nội dung chính
      </a>

      {/* Top Minimalist Reading Progress & Controls */}
      <ReadingBar essayTitle={essay.title} />

      {/* 2-Column Academic Monograph Grid (Desktop: Fixed Sticky TOC + Symmetrical Full-Measure Content) -> 1-Column (Mobile) */}
      <div className="mx-auto max-w-[1300px] px-4 pb-24 pt-5 sm:px-6 lg:grid lg:grid-cols-[255px_minmax(0,1fr)] lg:items-start lg:gap-10 lg:px-8 lg:pb-20 lg:pt-8 xl:grid-cols-[265px_minmax(0,1fr)] xl:gap-12">
        {/* Left Fixed Sticky Table of Contents (Desktop) */}
        <aside
          aria-label="Mục lục chuyên khảo"
          className="no-print hidden lg:sticky lg:top-16 lg:block lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto lg:pr-4"
        >
          <TableOfContents items={essay.toc} variant="desktop" />
        </aside>

        {/* Main Long-Form Academic Reading Column */}
        <main
          id="noi-dung-chinh"
          tabIndex={-1}
          className="print-full-width min-w-0 w-full focus:outline-none"
        >
          {/* Mobile Collapsible Table of Contents + Floating Quick-Nav Drawer */}
          <TableOfContents items={essay.toc} variant="mobile" />

          <article>
            <AcademicHeader
              title={essay.title}
              wordCount={essay.wordCount}
              readingTimeMinutes={essay.readingTimeMinutes}
              referenceCount={essay.references.length}
              sectionCount={essay.sectionCount}
            />

            <EssayRenderer
              blocks={essay.blocks}
              referencesById={essay.referencesById}
            />

            <OrnamentalDivider variant="end" />

            <BibliographySection references={essay.references} />
          </article>
        </main>
      </div>
    </div>
  );
}
