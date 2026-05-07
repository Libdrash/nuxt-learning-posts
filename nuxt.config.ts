// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt"],
  css: ["@/assets/style.scss"],
  runtimeConfig: {
    public: {
      siteUrl: "http://localhost:3000",
      siteName: "Nuxt Posts Lab",
      siteDescription:
        "Учебный Nuxt pet-проект: маршруты, middleware, plugins, composables, stores, CRUD и Tailwind UI.",
      socialImage: "/planet.png",
      apiBase: "http://localhost:3001",
    },
  },
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      titleTemplate: "%s · Nuxt Posts Lab",
      htmlAttrs: {
        lang: "ru",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Учебный Nuxt pet-проект с аккуратной структурой и best practices по SEO.",
        },
        { name: "theme-color", content: "#e0f2fe" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/planet.png" },
      ],
    },
  },
  routeRules: {},
});
