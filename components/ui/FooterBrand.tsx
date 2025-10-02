export default function FooterBrand() {
  return (
    <footer className="mt-10 border-t border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-screen-xl px-4 h-16 flex items-center justify-between text-sm opacity-80">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="AQLINK" className="h-5 w-auto" />
          <span>© {new Date().getFullYear()} AQLINK</span>
        </div>
        <a href="https://t.me/NomadApps" className="hover:opacity-100">Поддержка</a>
      </div>
    </footer>
  );
}