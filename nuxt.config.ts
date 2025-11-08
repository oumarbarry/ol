import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  compatibilityDate: "latest",
  devtools: { enabled: true },

  css: ["~/assets/css/tailwind.css"],
  vite: { plugins: [tailwindcss()] },

  experimental: { typedPages: true },

  nitro: {
    experimental: {
      legacyExternals: true,
    },
  },

  modules: [
    "@nuxt/eslint",
    "@vueuse/nuxt",
    "shadcn-nuxt",
    "nuxt-lucide-icons",
    "@nuxt/fonts",
    "@dxup/nuxt",
    "@nuxtjs/shopify",
  ],

  eslint: { config: { standalone: false } },
  shadcn: { prefix: "" },
  lucide: { namePrefix: "" },
  fonts: { defaults: { weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] } }, // ['100 900']

  shopify: {
    name: "ol-store",

    clients: {
      storefront: {
        apiVersion: "2025-10",
        mock: true,
      },
    },
  },

})
