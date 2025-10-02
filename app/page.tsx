"use client";

// Главная страница (лендинг) AQLINK
// Здесь мы показываем, что такое сервис, перечисляем его
// преимущества и даём пользователю начать работу или войти.

import Link from "next/link";

export const dynamic = "force-static";

export default function LandingPage() {
  return (
    <main className="min-h-[100svh] flex flex-col">
      {/* Hero section */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center px-4 py-32 overflow-hidden">
        {/* Плавный фон: всегда светлый бирюзовый градиент без тёмной темы */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#b9f1ef] via-[#d7f7f5] to-[#eafbf9]" />
        {/* Шум/зерно поверх градиента для глубины */}
        <div className="absolute inset-0 -z-10 bg-[url('/noise.png')] opacity-30" />
        {/* Заголовок и описание */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-aqlink-teal drop-shadow-md">
          Расширяйте возможности вашего бизнеса
        </h1>
        <p className="max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed">
          Создайте мобильную визитку всего за несколько кликов, подключите mini‑магазин и принимайте Kaspi Pay прямо в своём профиле.
        </p>
        {/* CTA кнопки */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="px-8 py-4 rounded-full bg-aqlink-teal text-white font-semibold shadow-lg hover:bg-aqlink-tealSoft focus:outline-none focus:ring-4 focus:ring-aqlink-teal/30 transition"
          >
            Попробовать бесплатно
          </Link>
          <Link
            href="/auth/login"
            className="px-8 py-4 rounded-full border-2 border-aqlink-teal text-aqlink-teal font-semibold hover:bg-aqlink-teal hover:text-white transition"
          >
            Войти
          </Link>
        </div>
      </section>

      {/* Features section */}
      <section className="py-24 bg-gradient-to-b from-[#eafbf9] via-[#f3fdfc] to-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-12 text-aqlink-teal drop-shadow-md">
            Почему именно AQLINK?
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            <Feature
              title="Mini‑магазин"
              description="Продавайте товары и услуги прямо через визитку. Добавляйте цену, фото и кнопки «Купить» без сложных настроек."
            />
            <Feature
              title="Kaspi Pay и QR"
              description="Принимайте мгновенные платежи через Kaspi QR. Покупатели платят, а вы мгновенно видите их данные."
            />
            <Feature
              title="Адаптивный дизайн"
              description="Современный интерфейс в стиле iOS 26: плавные анимации, скруглённые углы и поддержка кастомных тем."
            />
            <Feature
              title="Портфолио и ссылки"
              description="Создавайте коллекции работ, прикрепляйте ссылки на соцсети, мессенджеры и сайт. Всё в одном месте."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

type FeatureProps = {
  title: string;
  description: string;
};

function Feature({ title, description }: FeatureProps) {
  return (
    <div className="rounded-2xl p-6 bg-white/70 backdrop-blur border border-black/5 shadow-md">
      <h3 className="text-xl font-semibold mb-2 text-aqlink-teal">
        {title}
      </h3>
      <p className="text-sm text-gray-700 leading-relaxed">
        {description}
      </p>
    </div>
  );
}