"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink, Loader2 } from "lucide-react";

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
  snippet: string;
}

export default function RSSFeed() {
  const t = useTranslations("Resources");
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/rss")
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-navy/40" />
      </div>
    );
  }

  if (error || items.length === 0) {
    return (
      <p className="py-12 text-center text-charcoal/60">{t("noArticles")}</p>
    );
  }

  function formatDate(dateStr: string) {
    if (!dateStr) return "";
    try {
      return new Date(dateStr).toLocaleDateString("en-CA", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "";
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <a
          key={i}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between rounded-xl border border-navy/10 bg-white p-5 transition-shadow hover:shadow-md"
        >
          <div>
            <h3 className="line-clamp-3 font-medium text-navy group-hover:text-teal-dark">
              {item.title}
            </h3>
            {item.snippet && (
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-charcoal/60">
                {item.snippet}
              </p>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-charcoal/50">
            <span className="rounded bg-navy/5 px-2 py-0.5 font-medium">
              {item.source}
            </span>
            {item.pubDate && <span>{formatDate(item.pubDate)}</span>}
          </div>
        </a>
      ))}
    </div>
  );
}
