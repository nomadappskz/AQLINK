// data/types.ts
export type Theme =
  | { kind: "none" }
  | { kind: "gradient"; gradient?: "radial" | "linear"; vignette?: number };

export type BlockText = { kind: "text"; text: string };
export type BlockButton = { kind: "button"; title: string; url: string };

// Типы для более сложных блоков
export type PortfolioItem = {
  title: string;
  subtitle?: string;
  image: string;
  href?: string;
  size?: "s" | "m" | "l";
};
export type BlockPortfolio = { kind: "portfolio"; items: PortfolioItem[] };

// Товар может иметь обычную цену и цену по подписке. Если цена по подписке
// не указана, то она равна обычной цене (без скидки).
export type ProductsItem = {
  title: string;
  priceKzt: number;
  subscriberPriceKzt?: number;
  image: string;
  description?: string;
  // Уникальный код товара, который будет отправляться в заказе.
  code?: string;
};

// Блок товаров (витрина). Содержит список товаров и настройки подписки.
export type BlockProducts = {
  kind: "products";
  items: ProductsItem[];
  // Стоимость подписки на витрину (в тенге). Если не задана, витрина открыта
  subscriptionPriceKzt?: number;
  // Доступные варианты срока подписки в месяцах (1,3,6,12)
  subscriptionDurations?: number[];
  // Является ли витрина приватной (только для подписчиков)
  private?: boolean;
  // Число подписчиков (для отображения доверия)
  subscribersCount?: number;
  // Заголовок блока витрины (можно переименовать в "Услуги", "Магазин" и т.д.)
  title?: string;
};

export type ServiceItem = {
  title: string;
  priceFromKzt: number;
  priceToKzt?: number;
  description?: string;
};
export type BlockServices = { kind: "services"; items: ServiceItem[] };

// Блок записи на услугу (appointment). На MVP отображает заглушку и собирает пожелания.
export type BlockBooking = {
  kind: "booking";
  // В будущем здесь появятся поля: список услуг, время записи и т. д.
};

// общий тип Block
export type Block =
  | BlockText
  | BlockButton
  | BlockPortfolio
  | BlockProducts
  | BlockServices
  | BlockBooking;

// Возможные тарифы. "business" добавлен для расширенного функционала.
export type Plan = "free" | "pro" | "business";

export type Profile = {
  name: string;
  bio?: string;
  avatarUrl?: string;
};

export type PageSchema = {
  username: string;
  lang: "ru" | "en";
  plan: Plan;
  theme: Theme;
  profile: Profile;
  blocks: Block[];
};