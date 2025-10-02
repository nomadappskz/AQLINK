import { plans } from "@/data/plans";

export default function PricingPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-center mb-8">Выберите тариф</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl bg-white dark:bg-aqlink-tealSoft p-6 shadow border border-black/5 dark:border-white/10 flex flex-col"
          >
            <div className="text-xl font-bold mb-2">{p.title}</div>
            <div className="text-sm opacity-80 mb-4">{p.priceNote}</div>
            {/* Кнопка оформления тарифа. Перенаправляет на страницу оплаты */}
            <a
              href="/pay/new"
              className={`mb-6 inline-flex justify-center items-center rounded-xl px-4 py-3 font-medium text-white
                 ${p.id === "business" ? "bg-emerald-600" : p.id === "pro" ? "bg-indigo-600" : "bg-gray-400"}`}
            >
              {p.cta} →
            </a>
            <div className="text-sm font-semibold mb-2">
              {p.id === "free"
                ? "ОСНОВНЫЕ ВОЗМОЖНОСТИ"
                : p.id === "pro"
                ? "ВСЕ FREE ФУНКЦИИ ПЛЮС"
                : "ВСЕ PRO ФУНКЦИИ ПЛЮС"}
            </div>
            <ul className="space-y-2 text-sm">
              {p.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1">✅</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="text-center text-xs opacity-60 mt-8">
        Цены указаны ориентировочно по рынку РК • Оплата Kaspi/QR • Промокоды поддерживаются
      </p>
    </main>
  );
}