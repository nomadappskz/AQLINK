"use client";

import { useState } from "react";

interface Tariff {
  id: string;
  name: string;
  price: number;
  description?: string;
}

// Список тарифов: для MVP можно расширить
const tariffs: Tariff[] = [
  { id: "free", name: "Free", price: 0, description: "Бесплатный тариф" },
  { id: "pro", name: "Pro", price: 5000, description: "Больше блоков и возможностей" },
  { id: "biz", name: "Biz", price: 15000, description: "Для бизнеса: полный функционал" },
];

export default function PayPage() {
  const [selected, setSelected] = useState<Tariff | null>(null);
  const [kaspi, setKaspi] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    // Здесь можно отправить данные администратору или в Supabase
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <main className="min-h-[100svh] flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-white dark:from-aqlink-tealSoft/30 dark:via-aqlink-teal/20 dark:to-black p-4 text-center">
        <div className="max-w-md bg-white/70 dark:bg-white/10 p-8 rounded-2xl shadow-md backdrop-blur border border-black/5 dark:border-white/10">
          <h1 className="text-2xl font-semibold mb-4 text-aqlink-teal dark:text-white">
            Спасибо за заявку!
          </h1>
          <p className="mb-6 text-gray-700 dark:text-gray-300">
            Мы получили вашу заявку. После подтверждения оплаты тариф будет активирован.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[100svh] flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-white dark:from-aqlink-tealSoft/30 dark:via-aqlink-teal/20 dark:to-black p-4">
      <div className="w-full max-w-lg bg-white/70 dark:bg-white/10 p-8 rounded-2xl shadow-md backdrop-blur border border-black/5 dark:border-white/10">
        <h1 className="text-2xl font-semibold mb-6 text-aqlink-teal dark:text-white text-center">
          Оплата тарифа
        </h1>
        {/* Выбор тарифа */}
        <div className="space-y-4 mb-6">
          {tariffs.map((t) => (
            <button
              key={t.id}
              className={`w-full px-6 py-3 rounded-lg text-left border ${selected?.id === t.id ? "bg-aqlink-teal text-white" : "bg-white/80 dark:bg-white/5 text-aqlink-teal"} hover:bg-aqlink-teal hover:text-white transition`}
              onClick={() => setSelected(t)}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{t.name}</span>
                <span className="text-sm opacity-70">{t.price === 0 ? "Бесплатно" : `${t.price.toLocaleString()} ₸`}</span>
              </div>
              {t.description && (
                <p className="text-xs mt-1 opacity-70">
                  {t.description}
                </p>
              )}
            </button>
          ))}
        </div>
        {/* Форма с номером Kaspi */}
        {selected && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-lg font-semibold text-aqlink-teal dark:text-white">
              Выбранный тариф: {selected.name}
            </h2>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Номер Kaspi (для оплаты)
            </label>
            <input
              type="text"
              placeholder="8 700 123 45 67"
              value={kaspi}
              onChange={(e) => setKaspi(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-gray-800 dark:text-white"
            />
            <button
              type="submit"
              className="w-full px-4 py-3 rounded-lg bg-aqlink-teal text-white font-semibold hover:bg-aqlink-tealSoft transition"
            >
              Отправить заявку
            </button>
            <p className="text-xs opacity-60 mt-2 text-gray-700 dark:text-gray-400">
              После нажатия вам откроется чат с администратором, где можно завершить оплату.
            </p>
          </form>
        )}
      </div>
    </main>
  );
}