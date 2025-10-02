"use client";

import { useState } from "react";
import type { BlockProducts } from "@/data/types";

/**
 * Блок товаров (витрина). Поддерживает приватный режим, подписку и
 * двойные цены: обычную и по подписке. В демонстрационном режиме
 * статус подписки хранится в локальном состоянии. При нажатии на
 * кнопку «Оформить подписку» подписка активируется.
 */
export default function ProductsBlock(props: BlockProducts) {
  const {
    items,
    subscriptionPriceKzt,
    subscriptionDurations,
    private: isPrivate,
    subscribersCount,
    title,
  } = props;
  // Флаг, определяющий, оформлена ли подписка. На MVP-хранится локально.
  const [subscribed, setSubscribed] = useState<boolean>(false);
  // Корзина выбранных товаров
  const [cart, setCart] = useState<typeof items>([]);

  // Добавление товара в корзину
  const addToCart = (item: (typeof items)[number]) => {
    setCart([...cart, item]);
  };
  // Очистка корзины
  const clearCart = () => setCart([]);

  // Форматирование чисел в тенге. Если значение 0 — «Бесплатно».
  const fmt = (v?: number) => {
    if (!v || v === 0) return "Бесплатно";
    return new Intl.NumberFormat("ru-KZ").format(v) + " ₸";
  };

  // Сумма заказа
  const totalRegular = cart.reduce((sum, item) => sum + (item.priceKzt ?? 0), 0);
  const totalWithSub = cart.reduce((sum, item) => sum + (item.subscriberPriceKzt ?? item.priceKzt ?? 0), 0);

  // Формирование текста заказа для WhatsApp/Telegram
  const orderMessage = () => {
    const lines = [] as string[];
    lines.push(`Заказ на сумму: ${fmt(subscribed ? totalWithSub : totalRegular)}`);
    if (subscribed) {
      lines.push(`Подписка: Активна ✅`);
      if (totalWithSub < totalRegular) {
        lines.push(`Сэкономлено: ${fmt(totalRegular - totalWithSub)}`);
      }
    } else {
      lines.push(`Подписка: Нет`);
    }
    lines.push(
      `Товары: ${cart
        .map((item) => `${item.title}${item.code ? ` (код ${item.code})` : ""}`)
        .join(", ")}`
    );
    lines.push(`Kaspi номер: `);
    return encodeURIComponent(lines.join("\n"));
  };

  // Если витрина приватная и пользователь не подписан, показываем сообщение
  if (isPrivate && !subscribed) {
    return (
      <div className="p-4 rounded-2xl border border-black/5 bg-white/70 backdrop-blur space-y-3">
        {title && <h3 className="text-lg font-semibold text-aqlink-teal">{title}</h3>}
        <div className="text-center space-y-2">
          <p className="font-semibold text-aqlink-teal">
            Витрина доступна только подписчикам
          </p>
          {subscriptionPriceKzt && (
            <p className="text-sm text-gray-700">
              Подписка: {fmt(subscriptionPriceKzt)} / {subscriptionDurations?.[0] || 1} мес.
            </p>
          )}
          <button
            className="px-4 py-2 rounded-lg bg-aqlink-teal text-white hover:bg-aqlink-tealSoft transition"
            onClick={() => setSubscribed(true)}
          >
            Оформить подписку
          </button>
          {subscribersCount !== undefined && (
            <p className="text-xs text-gray-600 mt-2">Подписчиков: {subscribersCount}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {title && <h3 className="text-lg font-semibold text-aqlink-teal">{title}</h3>}
      {/* Баннер подписки в открытой витрине */}
      {subscriptionPriceKzt && !subscribed && (
        <div className="p-3 rounded-xl bg-white/70 backdrop-blur border border-black/5 text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <span className="font-semibold text-aqlink-teal">
              Подписка {fmt(subscriptionPriceKzt)}
            </span>
            {subscriptionDurations && (
              <span className="ml-1 opacity-70">
                (на {subscriptionDurations.join("/")} мес.)
              </span>
            )}
          </div>
          <button
            className="px-3 py-2 bg-aqlink-teal text-white rounded-lg hover:bg-aqlink-tealSoft"
            onClick={() => setSubscribed(true)}
          >
            Оформить со скидкой
          </button>
        </div>
      )}
      {/* Список товаров */}
      <div className="grid grid-cols-1 gap-3">
        {items.slice(0, 1000).map((it, i) => (
          <div
            key={i}
            className="flex items-center gap-4 p-3 rounded-xl border border-black/5 bg-white/70 backdrop-blur"
          >
            <img
              src={it.image}
              alt={it.title}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="font-semibold">{it.title}</div>
              {/* Выводим цену в зависимости от подписки */}
              {subscribed && it.subscriberPriceKzt !== undefined ? (
                <div className="text-sm">
                  <span className="font-medium text-aqlink-teal">
                    {fmt(it.subscriberPriceKzt)}
                  </span>
                  {it.priceKzt > (it.subscriberPriceKzt ?? 0) && (
                    <span className="ml-2 line-through opacity-60">
                      {fmt(it.priceKzt)}
                    </span>
                  )}
                </div>
              ) : (
                <div className="text-sm">
                  <span className="font-medium text-gray-800">
                    {fmt(it.priceKzt)}
                  </span>
                  {it.subscriberPriceKzt !== undefined && it.subscriberPriceKzt < it.priceKzt && (
                    <span className="ml-2 opacity-70">
                      По подписке: {fmt(it.subscriberPriceKzt)}
                    </span>
                  )}
                </div>
              )}
            </div>
            <button
              className="px-3 py-2 rounded-lg bg-aqlink-teal text-white hover:opacity-90"
              onClick={() => addToCart(it)}
            >
              В корзину
            </button>
          </div>
        ))}
      </div>
      {/* Корзина */}
      {cart.length > 0 && (
        <div className="p-3 mt-4 rounded-xl border border-black/5 bg-white/70 backdrop-blur space-y-2">
          <h4 className="font-semibold text-aqlink-teal">Корзина</h4>
          <ul className="text-sm space-y-1">
            {cart.map((item, idx) => (
              <li key={idx} className="flex justify-between">
                <span>
                  {item.title}
                  {item.code && <span className="text-xs opacity-60"> (код {item.code})</span>}
                </span>
                <span>
                  {subscribed && item.subscriberPriceKzt !== undefined
                    ? fmt(item.subscriberPriceKzt)
                    : fmt(item.priceKzt)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-medium">
            <span>Итого:</span>
            <span>{subscribed ? fmt(totalWithSub) : fmt(totalRegular)}</span>
          </div>
          <a
            href={`https://wa.me/?text=${orderMessage()}`}
            className="block mt-2 px-4 py-2 text-center rounded-lg bg-aqlink-teal text-white hover:bg-aqlink-tealSoft"
          >
            Оформить заказ через WhatsApp
          </a>
          <button
            className="block w-full mt-1 text-xs text-center text-red-500 hover:underline"
            onClick={clearCart}
          >
            Очистить корзину
          </button>
        </div>
      )}
      {/* Отображаем количество подписчиков после оформления */}
      {subscribed && subscribersCount !== undefined && (
        <p className="text-xs text-gray-600 mt-2">Подписчиков: {subscribersCount}</p>
      )}
    </div>
  );
}