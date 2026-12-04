import { readFile } from "node:fs/promises";

const seriesTags = new Map([
  ["hardwoodcork", "Hardwood: Cork"],
  ["unbiased", "Unbiased"],
]);

export default async function () {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    const snapshot = await readFile(new URL("./reelsFallback.json", import.meta.url), "utf8");
    return formatReels(JSON.parse(snapshot));
  }

  const endpoint = new URL("https://graph.instagram.com/me/media");
  endpoint.searchParams.set("fields", "caption,permalink,thumbnail_url,timestamp,media_type");
  endpoint.searchParams.set("limit", "50");

  const response = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10000),
  }).catch(() => null);

  if (!response?.ok) {
    throw new Error(`Instagram feed request failed (HTTP ${response?.status ?? "unavailable"}).`);
  }

  const { data } = await response.json();
  return formatReels(data.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp)));
}

function formatReels(data) {
  return data
    .filter((item) => item.media_type === "VIDEO" &&
      /^https:\/\/www\.instagram\.com\/reel\/[\w-]+\/?$/.test(item.permalink))
    .map((item) => {
      const caption = item.caption ?? "";
      const tags = new Set(
        Array.from(caption.matchAll(/#([\p{L}\p{N}_]+)/gu), ([, tag]) => tag.toLowerCase()),
      );
      const series = Array.from(seriesTags, ([tag, name]) => tags.has(tag) ? name : null)
        .filter(Boolean)
        .join(" · ");
      return {
        categories: [tags.has("hardwoodcork") && "hardwood", tags.has("unbiased") && "unbiased"].filter(Boolean),
        permalink: item.permalink,
        thumbnail: item.thumbnail_url,
        title: caption.split("\n").map((line) => line.trim()).find(Boolean) || "Watch Reel",
        series: series || "E32 Sports",
      };
    });
}
