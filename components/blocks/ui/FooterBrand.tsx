export default function FooterBrand({ variant = "user" }: { variant?: "user" | "site" }) {
  if (variant === "site") {
    return (
      <footer className="w-full mt-10 py-10 text-center">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-xs opacity-60 mb-3">Разработано</div>
          <div className="text-lg md:text-2xl font-extrabold tracking-widest">
            NOMADAPPS · IT & AI SYSTEMS · 2025
          </div>
          <div className="mt-3 flex items-center justify-center gap-3 opacity-80">
            <img src="/nomadapps.png"        alt="NomadApps" className="h-6 block dark:hidden" />
            <img src="/nomadapps_white.png"  alt="NomadApps" className="h-6 hidden dark:block" />
          </div>
        </div>
      </footer>
    );
  }

  return (
    <div className="pt-2 text-center text-xs opacity-60">
      Создано в <a className="underline" href="https://aqlink.kz" target="_blank">AQLINK.kz</a>
    </div>
  );
}