export default function PayPage({ params }: { params: { invoiceId: string } }) {
  // Здесь на старте просто показываем инструкцию.
  // Дальше добавим QR и статус "Я оплатил" -> смена статуса заказа.
  return (
    <main className="w-full max-w-md mx-auto px-4 py-10">
      <div className="bg-white dark:bg-aqlink-tealSoft rounded-2xl shadow p-6 space-y-4">
        <h1 className="text-xl font-bold">Оплата</h1>
        <p className="opacity-80 text-sm">
          Номер счёта: <strong>{params.invoiceId}</strong>
        </p>
        <ol className="list-decimal ml-5 space-y-2 text-sm">
          <li>Отсканируйте QR Kaspi (или откройте ссылку оплаты).</li>
          <li>Оплатите указанную сумму.</li>
          <li>Нажмите кнопку «Я оплатил», чтобы мы проверили оплату.</li>
        </ol>
        <button className="w-full py-3 rounded-xl bg-aqlink-teal text-white hover:opacity-90">
          Я оплатил
        </button>
      </div>
    </main>
  );
}