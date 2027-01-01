import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Newsreader } from "next/font/google";
import {
  getBasePath,
  getSiteUrl,
  SITE_AUTHOR,
  SITE_DESCRIPTION,
  SITE_SHORT_TITLE,
  SITE_TITLE,
} from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: true,
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const siteUrl = getSiteUrl();
const basePath = getBasePath();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_SHORT_TITLE}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_SHORT_TITLE,
  category: "Religion & Spirituality",
  keywords: [
    "Linh đạo Dòng Tên",
    "Linh đạo Inhaxiô",
    "Linh Thao",
    "Thánh Inhaxiô Loyola",
    "Kinh Dâng Ngày",
    "Kinh Dâng Hiến Suscipe",
    "Phút Hồi Tâm buổi sáng",
    "Xét Mình Riêng",
    "Tông Đồ Cầu Nguyện",
    "Pray As You Go",
    "Sacred Space",
    "Click to Pray",
    "Ad Majorem Dei Gloriam",
  ],
  authors: [{ name: SITE_AUTHOR }],
  creator: SITE_AUTHOR,
  publisher: SITE_AUTHOR,
  alternates: {
    canonical: `${siteUrl}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "article",
    locale: "vi_VN",
    url: `${siteUrl}/`,
    siteName: SITE_SHORT_TITLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    section: "Linh đạo Dòng Tên",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_TITLE} (${SITE_SHORT_TITLE})`,
        type: "image/png",
      },
    ],
    tags: [
      "Linh đạo Dòng Tên",
      "Linh đạo Inhaxiô",
      "Sách Linh Thao",
      "Kinh Dâng Ngày",
      "Suscipe",
      "Phút Hồi Tâm",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [`${siteUrl}/og-image.png`],
  },
  icons: {
    icon: [{ url: `${basePath}/icon.svg`, type: "image/svg+xml" }],
    apple: [
      {
        url: `${basePath}/apple-touch-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: SITE_SHORT_TITLE,
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F4" },
    { media: "(prefers-color-scheme: dark)", color: "#161412" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeInitScript = `
(function() {
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem('ignatian-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      root.setAttribute('data-theme', savedTheme);
    }
    var savedSize = localStorage.getItem('ignatian-font-size');
    if (savedSize === 'sm' || savedSize === 'md' || savedSize === 'lg') {
      root.setAttribute('data-font-size', savedSize);
    } else {
      root.setAttribute('data-font-size', 'md');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${newsreader.variable} ${beVietnamPro.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh bg-canvas text-ink antialiased selection:bg-[var(--accent-secondary-soft)]">
        {children}
      </body>
    </html>
  );
}
