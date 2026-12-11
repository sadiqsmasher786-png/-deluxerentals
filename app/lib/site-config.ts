const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteOrigin =
  process.env.NODE_ENV === "production"
    ? "https://deluxerentals.online"
    : configuredSiteUrl || "http://localhost:3000";

export const siteUrl = siteOrigin.replace(/\/+$/, "");
