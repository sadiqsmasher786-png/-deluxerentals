const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const fallbackSiteUrl =
  process.env.NODE_ENV === "production"
    ? "https://deluxerentals.online"
    : "http://localhost:3000";

export const siteUrl = (configuredSiteUrl || fallbackSiteUrl).replace(
  /\/+$/,
  ""
);
