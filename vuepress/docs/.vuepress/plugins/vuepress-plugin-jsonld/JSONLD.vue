<template></template>

<script>
/* global JSONLD_OPTIONS */

function toIsoString(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function joinUrl(host, base, path) {
  const cleanHost = (host || "").replace(/\/+$/, "");
  const cleanBase = (base || "/").replace(/\/+$/, "");
  const cleanPath = path ? (path.startsWith("/") ? path : `/${path}`) : "/";
  return `${cleanHost}${cleanBase}${cleanPath}`;
}

export default {
  created() {
    if (typeof this.$ssrContext === "undefined") return;

    const opts = typeof JSONLD_OPTIONS !== "undefined" ? JSONLD_OPTIONS : {};
    const host = this.$frontmatter.host || opts.host || "";
    const base = (this.$site && this.$site.base) || "/";
    const pageUrl = host ? joinUrl(host, base, this.$page.path) : this.$page.path;

    const fmAuthor = this.$frontmatter.author;
    const themeAuthor = (this.$themeConfig && this.$themeConfig.author) || {};
    const authorName =
      (typeof fmAuthor === "string" ? fmAuthor : fmAuthor && fmAuthor.name) ||
      themeAuthor.name ||
      this.$siteTitle ||
      "";
    const authorUrl =
      (fmAuthor && typeof fmAuthor === "object" && fmAuthor.link) ||
      themeAuthor.link ||
      host ||
      "";

    const fallbackIso = new Date().toISOString();
    const dateModified = toIsoString(this.$page.lastUpdated) || fallbackIso;
    const datePublished =
      toIsoString(this.$page.frontmatter && this.$page.frontmatter.date) ||
      dateModified;

    const jsonld = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: this.$page.title || this.$title || "",
      url: pageUrl,
      image: [
        (this.$themeConfig &&
          this.$themeConfig.blogger &&
          this.$themeConfig.blogger.avatar) ||
          "",
      ].filter(Boolean),
      datePublished,
      dateModified,
      author: [
        {
          "@type": "Person",
          name: authorName,
          url: authorUrl,
        },
      ],
    };

    const serialized = JSON.stringify(jsonld).replace(/</g, "\\u003c");
    this.$ssrContext.userHeadTags += `<script type="application/ld+json">${serialized}<\/script>`;
  },
};
</script>
