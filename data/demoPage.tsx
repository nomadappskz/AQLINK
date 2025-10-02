// data/demoPage.tsx
import type { PageSchema } from "./types";

export function getDemoPage(username: string): PageSchema {
  return {
    username,
    lang: "ru",
    plan: "free",
    theme: { kind: "gradient", gradient: "radial", vignette: 0.4 },
    profile: {
      name: "NomadApps",
      bio: "Digital products · ⚡️ Fast & polished · iOS-style",
      avatarUrl: "/avatar.png",
    },
    blocks: [
      { kind: "text", text: "Добро пожаловать! Это демо AQLINK в стиле iOS." },
      { kind: "button", title: "Открыть сайт", url: "https://nomadapps.kz" },
      { kind: "button", title: "Telegram", url: "https://t.me/NomadApps" },
      // пример блока продуктов: два продукта, один бесплатный
      {
        kind: "products",
        title: "Магазин",
        // Витрина открыта, но с ценами по подписке (пример скидки)
        subscriptionPriceKzt: 2000,
        subscriptionDurations: [1, 3, 6, 12],
        private: false,
        subscribersCount: 12,
        items: [
          {
            title: "Альбом 2025",
            code: "001",
            priceKzt: 1500,
            subscriberPriceKzt: 1200,
            image: "/avatar.png",
          },
          {
            title: "Набор иконок",
            code: "002",
            priceKzt: 0,
            subscriberPriceKzt: 0,
            image: "/logo-light.png",
          },
        ],
      },
      // пример блока услуг
      {
        kind: "services",
        items: [
          { title: "Консультация", priceFromKzt: 3000, description: "30 минут. Онлайн." },
          { title: "Дизайн визитки", priceFromKzt: 5000, priceToKzt: 10000 },
        ],
      },
    ],
  };
}