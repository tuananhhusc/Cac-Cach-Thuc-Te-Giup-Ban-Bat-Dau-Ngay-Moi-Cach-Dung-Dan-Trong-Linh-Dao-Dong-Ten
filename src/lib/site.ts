export const SITE_TITLE =
  "Các Cách Thực Tế Giúp Bạn Bắt Đầu Ngày Mới Cách Đúng Đắn Trong Linh Đạo Dòng Tên";

export const SITE_SHORT_TITLE = "Chuyên khảo Linh đạo Dòng Tên";

export const SITE_DESCRIPTION =
  "Chuyên khảo thực hành linh đạo Inhaxiô: nền tảng kỷ luật buổi sáng, bốn Phụ chú chuyển giao từ đêm sang sáng trong sách Linh Thao, Kinh Dâng Ngày, Kinh Dâng Hiến Suscipe, Xét Mình Riêng, Phút Hồi Tâm buổi sáng và các công cụ số của Dòng Tên.";

export const SITE_AUTHOR = "Nghiên cứu linh đạo truyền thống Dòng Tên";

export const GITHUB_PAGES_BASE_PATH =
  "/Cac-Cach-Thuc-Te-Giup-Ban-Bat-Dau-Ngay-Moi-Cach-Dung-Dan-Trong-Linh-Dao-Dong-Ten";

export const GITHUB_PAGES_URL = `https://tuananhhusc.github.io${GITHUB_PAGES_BASE_PATH}`;

export function getBasePath(): string {
  if (process.env.GITHUB_PAGES === "true") {
    return process.env.NEXT_PUBLIC_BASE_PATH ?? GITHUB_PAGES_BASE_PATH;
  }
  return process.env.NEXT_PUBLIC_BASE_PATH ?? "";
}

export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.GITHUB_PAGES === "true" ? GITHUB_PAGES_URL : undefined) ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL;

  if (!configured) {
    return "http://localhost:3000";
  }

  const trimmed = configured.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}
