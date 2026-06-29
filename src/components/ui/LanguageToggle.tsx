"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: "pt" | "en") => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div
      className="glass flex items-center rounded-full p-1"
      role="group"
      aria-label="Language toggle"
    >
      <button
        onClick={() => switchLocale("pt")}
        className={cn(
          "rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300",
          locale === "pt"
            ? "bg-gradient-to-r from-accent-cyan to-accent-purple text-white"
            : "text-muted hover:text-foreground"
        )}
        aria-pressed={locale === "pt"}
      >
        PT
      </button>
      <button
        onClick={() => switchLocale("en")}
        className={cn(
          "rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300",
          locale === "en"
            ? "bg-gradient-to-r from-accent-cyan to-accent-purple text-white"
            : "text-muted hover:text-foreground"
        )}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
    </div>
  );
}
