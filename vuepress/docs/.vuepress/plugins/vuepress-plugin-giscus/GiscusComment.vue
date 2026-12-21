<template>
  <div
    v-show="visible"
    id="vuepress-plugin-comment"
    class="giscus-wrapper"
  >
    <div ref="host" class="giscus"></div>
  </div>
</template>

<script>
/* global GISCUS_CONFIG */
const SCRIPT_SRC = "https://giscus.app/client.js";

export default {
  name: "GiscusComment",
  computed: {
    visible() {
      const fm = (this.$frontmatter || this.$page.frontmatter || {});
      if (fm.home) return false;
      if (fm.comment === false || fm.comments === false) return false;
      return true;
    },
  },
  watch: {
    "$page.path"() {
      this.attachToPage();
      this.reload();
    },
    visible(val) {
      if (val) {
        this.attachToPage();
        this.reload();
      }
    },
  },
  mounted() {
    this.attachToPage();
    this.observeTheme();
    if (this.visible) this.reload();
  },
  beforeDestroy() {
    if (this._obs) this._obs.disconnect();
  },
  methods: {
    attachToPage() {
      if (typeof document === "undefined" || !this.$el) return;
      const page =
        document.querySelector("main.page") ||
        document.querySelector(".page");
      if (page && this.$el.parentNode !== page) {
        page.appendChild(this.$el);
      }
    },
    giscusTheme() {
      if (typeof document === "undefined") return "preferred_color_scheme";
      const cls = document.body.className || "";
      if (cls.includes("theme-mode-dark")) return "dark";
      if (cls.includes("theme-mode-read")) return "light";
      if (cls.includes("theme-mode-light")) return "light";
      return "preferred_color_scheme";
    },
    reload() {
      if (typeof window === "undefined" || !this.visible) return;
      this.$nextTick(() => {
        const host = this.$refs.host;
        if (!host) return;
        host.innerHTML = "";
        const cfg = GISCUS_CONFIG || {};
        const script = document.createElement("script");
        script.src = SCRIPT_SRC;
        script.async = true;
        script.crossOrigin = "anonymous";
        const attrs = {
          "data-repo": cfg.repo,
          "data-repo-id": cfg.repoId,
          "data-category": cfg.category,
          "data-category-id": cfg.categoryId,
          "data-mapping": cfg.mapping || "pathname",
          "data-strict": cfg.strict || "1",
          "data-reactions-enabled": cfg.reactionsEnabled || "1",
          "data-emit-metadata": "0",
          "data-input-position": cfg.inputPosition || "top",
          "data-theme": this.giscusTheme(),
          "data-lang": cfg.lang || "zh-CN",
          "data-loading": "lazy",
        };
        Object.keys(attrs).forEach((key) => {
          if (attrs[key] != null && attrs[key] !== "") {
            script.setAttribute(key, attrs[key]);
          }
        });
        host.appendChild(script);
      });
    },
    setTheme() {
      if (!this.$el) return;
      const iframe = this.$el.querySelector("iframe.giscus-frame");
      if (!iframe || !iframe.contentWindow) return;
      iframe.contentWindow.postMessage(
        { giscus: { setConfig: { theme: this.giscusTheme() } } },
        "https://giscus.app"
      );
    },
    observeTheme() {
      if (typeof MutationObserver === "undefined") return;
      this._obs = new MutationObserver(() => this.setTheme());
      this._obs.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
      });
    },
  },
};
</script>

<style>
.giscus-wrapper {
  max-width: 1035px;
  margin: 0 auto;
  padding: 1rem 2.5rem 2.5rem;
}
@media (max-width: 959px) {
  .giscus-wrapper {
    padding: 1rem 1.5rem 2rem;
  }
}
@media (max-width: 419px) {
  .giscus-wrapper {
    padding: 1rem 1rem 1.5rem;
  }
}
</style>
