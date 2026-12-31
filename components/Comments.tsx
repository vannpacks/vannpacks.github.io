"use client";

import Giscus from "@giscus/react";
import { giscusConfig } from "@/lib/giscus";

export default function Comments({ slug }: { slug: string }) {
  if (!giscusConfig.categoryId) {
    return (
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        Comments are coming soon.
      </p>
    );
  }

  return (
    <Giscus
      repo={giscusConfig.repo}
      repoId={giscusConfig.repoId}
      category={giscusConfig.category}
      categoryId={giscusConfig.categoryId}
      // One discussion thread per post, keyed by slug so it survives URL changes.
      mapping="specific"
      term={`writing/${slug}`}
      strict="1"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme="transparent_dark"
      lang="en"
      loading="lazy"
    />
  );
}
