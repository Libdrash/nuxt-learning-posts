// Ссылка на официальную документацию по конфигу Nuxt.
// https://nuxt.com/docs/api/configuration/nuxt-config
// Экспортируем основной конфиг Nuxt через helper-функцию.
export default defineNuxtConfig({
  // Фиксируем дату совместимости Nuxt-фич.
  compatibilityDate: "2025-07-15",
  // Включаем Nuxt DevTools для удобной отладки.
  devtools: { enabled: true },
  // Подключаем модули Tailwind CSS и Pinia.
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt"],
  // Подключаем глобальный scss-файл со стилями.
  css: ["@/assets/style.scss"],
  // Раздел runtime-конфига (доступен на сервере и клиенте).
  runtimeConfig: {
    // Публичная часть runtime-конфига (доступна и в браузере).
    public: {
      // Базовый URL сайта для canonical/og/sitemap в dev.
      siteUrl: "http://localhost:3000",
      // Человеко-читаемое имя сайта/проекта.
      siteName: "Nuxt Posts Lab",
      // Базовое описание проекта для SEO.
      siteDescription:
        "Учебный Nuxt pet-проект: маршруты, middleware, plugins, composables, stores, CRUD и Tailwind UI.",
      // Путь к картинке для соцсетей (Open Graph/Twitter).
      socialImage: "/planet.png",
      // Базовый URL API (json-server).
      apiBase: "http://localhost:3001",
    },
  },
  // Настройки уровня приложения Nuxt.
  app: {
    // Настройка анимации перехода между страницами.
    pageTransition: { name: "page", mode: "out-in" },
    // Глобальные теги head по умолчанию.
    head: {
      // Шаблон заголовка страницы: "Заголовок · Nuxt Posts Lab".
      titleTemplate: "%s · Nuxt Posts Lab",
      // Атрибуты для тега <html>.
      htmlAttrs: {
        // Основной язык документа.
        lang: "ru",
      },
      // Массив глобальных meta-тегов.
      meta: [
        // Кодировка документа.
        { charset: "utf-8" },
        // Настройки viewport для адаптивности.
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        // Блок стандартного описания сайта.
        {
          // Имя мета-тега description.
          name: "description",
          // Текст описания для SEO/сниппета.
          content:
            "Учебный Nuxt pet-проект с аккуратной структурой и best practices по SEO.",
        },
        // Цвет темы для мобильных браузеров.
        { name: "theme-color", content: "#e0f2fe" },
        // Отключение автодетекта телефона в iOS.
        { name: "format-detection", content: "telephone=no" },
      ],
      // Массив глобальных link-тегов.
      link: [
        // Основная favicon-иконка сайта.
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        // Иконка для iOS/Apple устройств.
        { rel: "apple-touch-icon", href: "/planet.png" },
      ],
    },
  },
  // Правила для отдельных маршрутов.
  routeRules: {},
// Закрываем объект конфига Nuxt.
});
