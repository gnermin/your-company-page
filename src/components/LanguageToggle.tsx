import { useLang } from "@/i18n/LanguageContext";
import type { Lang } from "@/i18n/translations";

const options: Lang[] = ["bs", "en"];

const LanguageToggle = ({ className = "" }: { className?: string }) => {
  const { lang, setLang, t } = useLang();

  return (
    <div role="group" aria-label={t.nav.language} className={`flex rounded-md border ${className}`}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          className={`min-h-11 min-w-11 rounded-[5px] text-[15px] font-semibold uppercase ${
            lang === option ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;
