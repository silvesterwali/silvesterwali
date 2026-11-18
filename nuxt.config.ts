// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/ui",
    "@nuxtjs/seo",
    "@nuxt/image",
    "@nuxtjs/html-validator",
    "nuxt-gtag",
    "nuxt-delay-hydration",
  ],

  devtools: {
    enabled: true,
  },

  css: ["~/assets/css/main.css"],
  site: {
    url: "https://silvesterwali.my.id",
    name: "Silvester Wali",
    description:
      "Full-stack developer with 7+ years building production apps in TypeScript (Nuxt, Vue, React/Next.js) and PHP/Laravel. Open to remote, hybrid, or relocation.",
    defaultLocale: "en",
  },

  ogImage: {
    // Static /og/og-image.jpg is used instead of runtime OG generation.
    enabled: false,
  },

  robots: {
    sitemap: "/sitemap.xml",
    blockNonSeoBots: true,
  },

  aiReady: {
    // Lighthouse's robots.txt parser flags Content-Signal as unknown.
    contentSignal: false,
  },

  // Static portfolio: no need for cross-deploy asset retention.
  skewProtection: false,

  seo: {
    redirectToCanonicalSiteUrl: true,
  },

  routeRules: {
    "/": { prerender: true },
    "/print-resume": { prerender: true },
    "/_nuxt/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
    "/hero/**": { headers: { "cache-control": "public, max-age=2592000, immutable" } },
    "/projects/**": { headers: { "cache-control": "public, max-age=2592000, immutable" } },
    "/companies/**": { headers: { "cache-control": "public, max-age=2592000, immutable" } },
    "/certificates/**": { headers: { "cache-control": "public, max-age=2592000, immutable" } },
    "/og/**": { headers: { "cache-control": "public, max-age=2592000, immutable" } },
  },

  nitro: {
    compressPublicAssets: true,
  },

  compatibilityDate: "2025-01-15",
  delayHydration: {
    debug: process.env.NODE_ENV === "development",
    mode: "mount",
  },

  gtag: {
    id: "GTM-WRNZ8CZM",
  },
  image: {
    format: ["webp"],
    provider: "none",
  },
  sitemap: {
    zeroRuntime: true,
    xsl: false,
    exclude: ["/print-resume"],
  },
  vite: {
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit", "@unhead/schema-org/vue"],
    },
  },
});
