export default defineNuxtConfig({
  app: {
    // pageTransition: {
    //   name: "page",
    //   mode: "out-in",
    // },
    head: {
      title: "osr",
      htmlAttrs: {
        lang: "ar",
      },
      meta: [
        //   {
        //     name: "description",
        //     content:
        //       "شركة مروج الدولي للمعجنات. شركة متخصصة في إنتاج الفطائر وجميع أنواع المعجنات والمخبوزات المميزة بحشوات متعددة، ومتخصصون في إنتاج الكيك والنواشف بأنواعها المت",
        //   },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/logo.svg" },
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css",
        },
      ],
    },
  },

  css: [
    "@fortawesome/fontawesome-svg-core/styles.css",
    "bootstrap/dist/css/bootstrap.rtl.css",
    "primevue/resources/themes/lara-light-green/theme.css",
    "primeicons/primeicons.css",
    "/node_modules/primeflex/primeflex.css",
    "~/assets/css/main.scss",
  ],

  runtimeConfig: {
    public: {
      base_url: "https://dashboard.calla-app.com/api/",
    },
  },

  modules: [
    "nuxt-primevue",
    "@pinia/nuxt",
    "@pinia-plugin-persistedstate/nuxt",
    "vue3-carousel-nuxt",
    "@nuxtjs/i18n",
    "nuxt-swiper",
  ],

  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith("swiper-"),
    },
  },

  plugins: ["~/plugins/fontawesome.js"],

  build: {
    transpile: [
      "@fortawesome/vue-fontawesome",
      "@fortawesome/fontawesome-svg-core",
      "@fortawesome/free-solid-svg-icons",
      "@fortawesome/free-regular-svg-icsons",
      "@fortawesome/free-brands-svg-icons",
    ],
  },

  // compatibilityDate: "2024-10-26",
  devtools: { enabled: false },

  compatibilityDate: "2025-01-07",
});
