import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://unlock-almaty.kz";

  return [
    { url: `${baseUrl}/`, lastModified: new Date() },
    { url: `${baseUrl}/autoelektrika`, lastModified: new Date() },
    { url: `${baseUrl}/unlock-keys`, lastModified: new Date() },
    { url: `${baseUrl}/articles`, lastModified: new Date() },
    { url: `${baseUrl}/evakuator`, lastModified: new Date() },
    { url: `${baseUrl}/shop`, lastModified: new Date() },
  ];
}
