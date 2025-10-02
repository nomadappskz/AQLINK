"use client";

import { useState } from "react";

export default function NewPaymentPage() {
  const [title, setTitle] = useState("Оплата услуги");
  const [amount, setAmount] = useState(1000);
  const [created, setCreated] = useState<any>(null);

  const create = () => {
    const inv = {
      id: Math.random().toString(36).slice(2, 8).toUpperCase(),
      title,
      amount,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("aqlink:lastPayment", JSON.stringify(inv));
    setCreated(inv);
  };

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-extrabold mb-4">Создать инвойс (Kaspi/QR — мок)</h1>

      {!created ? (
        <div className="rounded-xl bg-white dark:bg-aqlink-tealSoft p-4 shadow space-y-3">
          <input className="w-full rounded-lg border px-3 py-2" placeholder="Название"
                 value={title} onChange={e => setTitle(e.target.value)} />
          <input type="number" className="w-full rounded-lg border px-3 py-2" placeholder="Сумма, ₸"
                 value={amount} onChange={e => setAmount(Number(e.target.value || 0))} />
          <button onClick={create} className="px-4 py-2 rounded-xl bg-aqlink-teal text-white">Создать</button>
        </div>
      ) : (
        <div className="rounded-xl bg-white dark:bg-aqlink-tealSoft p-4 shadow space-y-4">
          <div className="text-sm opacity-80">Инвойс #{created.id}</div>
          <div className="text-lg font-semibold">{created.title}</div>
          <div className="text-sm">Сумма: {new Intl.NumberFormat("ru-KZ").format(created.amount)} ₸</div>

          {/* Заглушка QR */}
          <div className="rounded-lg border border-dashed p-6 text-center">
            <div className="font-semibold mb-1">Kaspi QR (заглушка)</div>
            <div className="text-xs opacity-70">Отсканируйте и оплатите. Затем нажмите «Я оплатил».</div>
          </div>

          <button
            onClick={() => {
              const raw = localStorage.getItem("aqlink:lastPayment");
              if (!raw) return;
              const inv = JSON.parse(raw);
              inv.status = "paid";
              inv.paidAt = new Date().toISOString();
              localStorage.setItem("aqlink:lastPayment", JSON.stringify(inv));
              alert("Спасибо! Оплата отмечена ✅");
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white"
          >
            Я оплатил
          </button>
        </div>
      )}
    </main>
  );
}