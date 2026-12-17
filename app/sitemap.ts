import type { MetadataRoute } from "next";
import { getEvents } from "@/lib/events";

const SITE = "https://whoisfatima.org";

const pages = [
  "",
  "/about",
  "/projects",
  "/projects/edulight-global-academy",
  "/donate",
  "/volunteer",
  "/events",
  "/gallery",
  "/contact",
];

/** Public pages and events. Admin routes are left out on purpose. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getEvents();
  return [
    ...pages.map((path) => ({ url: `${SITE}${path}` })),
    ...events.map((event) => ({ url: `${SITE}/events/${event.slug}` })),
  ];
}
