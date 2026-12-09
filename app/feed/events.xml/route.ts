import { allEvents } from "@/data/events-calendar";
import { WEBSITE_URLS } from "@/lib/config/constants";
import { PAGE_ROUTES } from "@/lib/routes/pages";
import { buildEventsRssXml } from "@/lib/utils/rss-utils";

const CACHE_CONTROL = "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";

export async function GET() {
  const body = buildEventsRssXml(allEvents, {
    description:
      "Upcoming and past meetups from Bonfire Events — a game development community in Prague and Zlin.",
    feedUrl: `${WEBSITE_URLS.BASE}${PAGE_ROUTES.FEED_EVENTS}`,
    link: `${WEBSITE_URLS.BASE}${PAGE_ROUTES.EVENT_UPCOMING}`,
    managingEditor: `${WEBSITE_URLS.CONTACT_EMAIL} (Bonfire Events)`,
    title: "Bonfire Events — Meetups",
  });

  return new Response(body, {
    headers: {
      "Cache-Control": CACHE_CONTROL,
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
    status: 200,
  });
}
