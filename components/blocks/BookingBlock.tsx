"use client";

import type { BlockBooking } from "@/data/types";

/**
 * Заглушка для блока записи на услугу. На MVP отображает
 * информационное сообщение и не имеет функционала.
 */
export default function BookingBlock(_props: BlockBooking) {
  return (
    <div className="p-4 rounded-2xl border border-black/5 bg-white/70 backdrop-blur">
      <h3 className="text-lg font-semibold text-aqlink-teal mb-2">Запись на услугу</h3>
      <p className="text-sm opacity-70">
        Функционал записи находится в разработке. В ближайших обновлениях вы
        сможете давать клиентам возможность выбирать время и оставлять заявку
        прямо в визитке.
      </p>
    </div>
  );
}