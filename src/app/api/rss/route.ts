import { NextResponse } from "next/server";
import Parser from "rss-parser";

const parser = new Parser({
  timeout: 8000,
  headers: {
    "User-Agent": "Derenoncourt-Law-RSS/1.0",
  },
});

const FEEDS = [
  {
    url: "https://www.canadianlawyermag.com/rss",
    source: "Canadian Lawyer",
  },
  {
    url: "https://www.law-now.com/feed",
    source: "CMS Law-Now",
  },
  {
    url: "https://www.lexpert.ca/rss",
    source: "Lexpert",
  },
  {
    url: "https://www.mondaq.com/canada/rss_feeds/latest_articles",
    source: "Mondaq Canada",
  },
  {
    url: "https://scc-csc.lexum.com/scc-csc/news/en/rss.xml",
    source: "Supreme Court of Canada",
  },
  {
    url: "https://ipvancouverblog.com/feed/",
    source: "IP Vancouver",
  },
];

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
  snippet: string;
}

let cache: { items: FeedItem[]; timestamp: number } | null = null;
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

export async function GET() {
  if (cache && Date.now() - cache.timestamp < CACHE_TTL) {
    return NextResponse.json(cache.items);
  }

  const allItems: FeedItem[] = [];

  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      try {
        const parsed = await parser.parseURL(feed.url);
        return (parsed.items || []).slice(0, 10).map((item) => ({
          title: item.title || "Untitled",
          link: item.link || "#",
          pubDate: item.pubDate || item.isoDate || "",
          source: feed.source,
          snippet: (item.contentSnippet || item.content || "")
            .replace(/<[^>]*>/g, "")
            .slice(0, 200),
        }));
      } catch {
        return [];
      }
    })
  );

  for (const result of results) {
    if (result.status === "fulfilled") {
      allItems.push(...result.value);
    }
  }

  const twoMonthsAgo = Date.now() - 1000 * 60 * 60 * 24 * 60;

  const recent = allItems.filter((item) => {
    if (!item.pubDate) return false;
    const d = new Date(item.pubDate).getTime();
    return d > twoMonthsAgo;
  });

  recent.sort((a, b) => {
    const da = new Date(a.pubDate).getTime();
    const db = new Date(b.pubDate).getTime();
    return db - da;
  });

  const items = recent.slice(0, 10);

  cache = { items, timestamp: Date.now() };

  return NextResponse.json(items, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
