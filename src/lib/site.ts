export const siteConfig = {
  name: "Westfield by Great Gulf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.westfieldbrampton.ca",
} as const;

export function getSiteUrl(path = "") {
  return `${siteConfig.url.replace(/\/$/, "")}${path}`;
}
