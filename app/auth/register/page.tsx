"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Простая страница регистрации. Пока без реальной отправки данных.
export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("Пароли не совпадают");
      return;
    }
    // Заглушка: после регистрации сразу переходим в дашборд
    router.push("/dashboard");
  };

  return (
    <main className="min-h-[100svh] flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-white to-white dark:from-aqlink-tealSoft/30 dark:via-aqlink-teal/20 dark:to-black p-4">
      <div className="w-full max-w-md rounded-2xl bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-md border border-black/5 dark:border-white/10">
        <h1 className="text-2xl font-semibold mb-6 text-center text-aqlink-teal dark:text-white">
          Регистрация
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-gray-800 dark:text-white"
          />
          <input
            type="password"
            required
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-gray-800 dark:text-white"
          />
          <input
            type="password"
            required
            placeholder="Подтвердите пароль"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-gray-800 dark:text-white"
          />
          <button
            type="submit"
            className="w-full px-4 py-3 rounded-lg bg-aqlink-teal text-white font-semibold hover:bg-aqlink-tealSoft transition"
          >
            Создать аккаунт
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
          Уже зарегистрированы? {" "}
          <Link href="/auth/login" className="text-aqlink-teal dark:text-white underline">
            Войти
          </Link>
        </p>
      </div>
    </main>
  );
}