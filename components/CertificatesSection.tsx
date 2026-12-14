"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { CertificateItem } from "@/lib/portfolio-data";

const CATEGORIES: Array<"All" | CertificateItem["category"]> = [
  "All",
  "Cybersecurity",
  "CTF",
  "Programming",
  "AI & Data",
];

export function CertificatesSection({ items }: { items: CertificateItem[] }) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | CertificateItem["category"]
  >("All");

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-1.5 mb-5"
        role="tablist"
        aria-label="Filter certificates by category"
      >
        {CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? items.length
              : items.filter((i) => i.category === category).length;
          if (count === 0) return null;

          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                isActive
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
              }`}
            >
              {category}{" "}
              <span
                className={`font-mono text-[11px] ${
                  isActive
                    ? "text-zinc-300 dark:text-zinc-600"
                    : "text-zinc-400 dark:text-zinc-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hairline Row List */}
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
        {filtered.map((cert) => {
          const href =
            cert.url ??
            (cert.file ? `/${encodeURIComponent(cert.file)}` : undefined);

          const rowContent = (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 py-3.5">
              <div className="min-w-0">
                <h3
                  className={`text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-snug ${
                    href ? "group-hover:underline underline-offset-4" : ""
                  }`}
                >
                  {cert.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{cert.issuer}</span>
                  <span>·</span>
                  <span>{cert.issued ?? cert.category}</span>
                  {cert.credentialId && (
                    <>
                      <span>·</span>
                      <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                        ID: {cert.credentialId}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {href && (
                <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                    {cert.url ? "Verify" : "PDF"}
                    <ExternalLink size={12} />
                  </span>
                </div>
              )}
            </div>
          );

          if (!href) {
            return (
              <div key={`${cert.title}-${cert.credentialId ?? cert.issuer}`}>
                {rowContent}
              </div>
            );
          }

          return (
            <a
              key={cert.file ?? cert.url ?? cert.title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block hover:bg-zinc-100/60 dark:hover:bg-zinc-900/40 -mx-3 px-3 rounded-md transition-colors"
            >
              {rowContent}
            </a>
          );
        })}
      </div>
    </div>
  );
}
