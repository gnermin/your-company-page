import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const { t } = useLang();
  const { resolvedTheme, setTheme } = useTheme();
  const night = resolvedTheme === "dark";
  const Icon = night ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => setTheme(night ? "light" : "dark")}
      aria-label={night ? t.nav.toDay : t.nav.toNight}
      className={`flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border px-3 text-[15px] font-medium hover:bg-secondary ${className}`}
    >
      <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
      <span className="hidden sm:inline">{night ? t.nav.day : t.nav.night}</span>
    </button>
  );
};

export default ThemeToggle;
