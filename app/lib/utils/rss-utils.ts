import { WEBSITE_URLS } from "@/lib/config/constants";
import { isTbaDate } from "@/lib/events/datetime";
import {
  formatSpeakerNameWithCompany,
  hasRenderableSpeakerName,
  isTbaSpeakerName,
} from "@/lib/events/speakers";
import type { EventItem } from "@/lib/events/types";
import type { Recording } from "@/lib/recordings/recordings";
import { PAGE_ROUTES } from "@/lib/routes/pages";

import { formatEventDateUTC } from "./locale";
import { escapeXml } from "./sitemap-utils";

export interface RssChannel {
  title: string;
  description: string;
  link: string;
  feedUrl: string;
  language?: string;
  managingEditor?: string;
}

function toRfc822Date(date: string) {
  return new Date(`${date}T00:00:00.000Z`).toUTCString();
}

function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }

  return `${WEBSITE_URLS.BASE}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

function buildItemDescription(recording: Recording) {
  if (recording.description?.trim()) {
    return recording.description.trim();
  }

  const parts = [
    recording.speaker.length > 0 ? `Speakers: ${recording.speaker.join(", ")}` : null,
    recording.episode ? `Episode: ${recording.episode}` : null,
    recording.location ? `Location: ${recording.location}` : null,
    recording.tags.length > 0 ? `Tags: ${recording.tags.join(", ")}` : null,
  ].filter(Boolean);

  return parts.join(" · ") || recording.title;
}

function cdata(value: string) {
  return `<![CDATA[${value.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
}

function renderCategories(tags: string[]) {
  return tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join("\n");
}

function renderCreators(speakers: string[]) {
  return speakers
    .map((speaker) => `      <dc:creator>${escapeXml(speaker)}</dc:creator>`)
    .join("\n");
}

function renderItem(recording: Recording) {
  const pageUrl = `${WEBSITE_URLS.BASE}${PAGE_ROUTES.WATCH(recording.slug, recording.shortId)}`;
  const thumbnailUrl = absoluteUrl(recording.thumbnail);
  const description = buildItemDescription(recording);
  const embedUrl = `${WEBSITE_URLS.EMBED.YOUTUBE_NOCOOKIE}/${recording.youtubeId}`;
  const categories = renderCategories(recording.tags);
  const creators = renderCreators(recording.speaker);

  return [
    "    <item>",
    `      <title>${escapeXml(recording.title)}</title>`,
    `      <link>${escapeXml(pageUrl)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(pageUrl)}</guid>`,
    `      <pubDate>${toRfc822Date(recording.date)}</pubDate>`,
    creators || null,
    categories || null,
    `      <description>${cdata(description)}</description>`,
    `      <content:encoded>${cdata(`<p>${escapeXml(description)}</p>`)}</content:encoded>`,
    `      <media:title>${escapeXml(recording.title)}</media:title>`,
    `      <media:description>${cdata(description)}</media:description>`,
    `      <media:thumbnail url="${escapeXml(thumbnailUrl)}" width="1280" height="720" />`,
    `      <media:content url="${escapeXml(recording.url)}" medium="video" type="text/html" isDefault="true">`,
    `        <media:player url="${escapeXml(embedUrl)}" />`,
    "      </media:content>",
    "    </item>",
  ]
    .filter(Boolean)
    .join("\n");
}

function eventPubDate(event: EventItem) {
  const announcedAtMs = event.announcedAt ? Date.parse(event.announcedAt) : Number.NaN;

  return Number.isFinite(announcedAtMs)
    ? new Date(announcedAtMs).toUTCString()
    : toRfc822Date(event.date);
}

function renderEventItem(event: EventItem) {
  const pageUrl = `${WEBSITE_URLS.BASE}${PAGE_ROUTES.EVENT(event.id)}`;
  const when = `${formatEventDateUTC(event.date, "en")}, ${event.time}`;
  const talks = event.speakers.filter(
    (speaker) => hasRenderableSpeakerName(speaker.name) && !isTbaSpeakerName(speaker.name),
  );
  const summary = [`${when} · ${event.venue}`, event.description.trim()]
    .filter(Boolean)
    .join("\n\n");
  const talkList =
    talks.length > 0
      ? `<ul>${talks
          .map(
            (talk) =>
              `<li><strong>${escapeXml(talk.topic)}</strong> · ${escapeXml(
                formatSpeakerNameWithCompany(talk.name, talk.company),
              )}</li>`,
          )
          .join("")}</ul>`
      : "";
  const content = [
    `<p><strong>${escapeXml(when)}</strong><br />${escapeXml(event.venue)}</p>`,
    event.description.trim() ? `<p>${escapeXml(event.description.trim())}</p>` : "",
    talkList,
  ].join("");

  return [
    "    <item>",
    `      <title>${escapeXml(`${event.title} (${formatEventDateUTC(event.date, "en")})`)}</title>`,
    `      <link>${escapeXml(pageUrl)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(pageUrl)}</guid>`,
    `      <pubDate>${eventPubDate(event)}</pubDate>`,
    `      <category>${escapeXml(event.location)}</category>`,
    `      <description>${cdata(summary)}</description>`,
    `      <content:encoded>${cdata(content)}</content:encoded>`,
    "    </item>",
  ].join("\n");
}

/** Every announced event with a date, newest first; upcoming ones lead the feed. */
export function buildEventsRssXml(events: EventItem[], channel: RssChannel) {
  const listed = events
    .filter((event) => event.announcementStatus !== "draft" && !isTbaDate(event.date))
    .toSorted((a, b) => b.date.localeCompare(a.date));
  const pubDates = listed.map((event) => Date.parse(eventPubDate(event)));

  return renderRss(
    channel,
    listed.map(renderEventItem).join("\n"),
    new Date(Math.max(0, ...pubDates)).toUTCString(),
  );
}

export function buildVideosRssXml(recordings: Recording[], channel: RssChannel) {
  const lastBuildDate =
    recordings.length > 0 ? toRfc822Date(recordings[0].date) : new Date().toUTCString();

  return renderRss(channel, recordings.map(renderItem).join("\n"), lastBuildDate);
}

function renderRss(channel: RssChannel, items: string, lastBuildDate: string) {
  const language = channel.language ?? "en";

  const channelBody = [
    `    <title>${escapeXml(channel.title)}</title>`,
    `    <link>${escapeXml(channel.link)}</link>`,
    `    <description>${escapeXml(channel.description)}</description>`,
    `    <language>${escapeXml(language)}</language>`,
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    "    <generator>Bonfire Events</generator>",
    channel.managingEditor
      ? `    <managingEditor>${escapeXml(channel.managingEditor)}</managingEditor>`
      : null,
    `    <atom:link href="${escapeXml(channel.feedUrl)}" rel="self" type="application/rss+xml" />`,
    items || null,
  ]
    .filter(Boolean)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
${channelBody}
  </channel>
</rss>
`;
}
