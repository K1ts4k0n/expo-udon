export default defineNuxtConfig({
  compatibilityDate: "2026-07-01",
  devtools: { enabled: false },
  modules: ["@nuxt/image"],
  css: ["~/assets/css/main.css"],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || "/",
    head: {
      htmlAttrs: { lang: "th" },
      titleTemplate: "%s | Udon Horti Expo 2026",
      meta: [
        { name: "theme-color", content: "#0A3B2E" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" }
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700;800;900&family=Noto+Sans+SC:wght@400;500;700;900&family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap"
        }
      ]
    }
  },
  runtimeConfig: {
    public: {
      sanityProjectId: "",
      sanityDataset: "production",
      sanityApiVersion: "2026-07-01"
    }
  },
  image: {
    domains: ["udonthaniexpo2026.com"],
    format: ["webp", "png"],
    quality: 86
  },
  typescript: {
    strict: true,
    typeCheck: false
  }
})
