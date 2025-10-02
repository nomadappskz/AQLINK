// app/i18n/dictionaries.ts
export const dict = {
  ru: {
    write: "Написать",
    contact: "Связаться",
    products: "Товары и услуги",
    publish: "Опубликовать",
    saved: "Сохранено",
    language: "Язык"
  },
  en: {
    write: "Write",
    contact: "Contact",
    products: "Products & Services",
    publish: "Publish",
    saved: "Saved",
    language: "Language"
  },
  kk: {
    write: "Жазу",
    contact: "Байланысу",
    products: "Тауарлар мен қызметтер",
    publish: "Жариялау",
    saved: "Сақталды",
    language: "Тіл"
  }
} as const;

export type DictKey = keyof typeof dict;