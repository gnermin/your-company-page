import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { useLang } from "@/i18n/LanguageContext";

const Header = () => {
  const { t } = useLang();
  const items = [
    { href: "#projekti", label: t.nav.projects },
    { href: "#usluge", label: t.nav.services },
    { href: "#ko-smo", label: t.nav.about },
    { href: "#kontakt", label: t.nav.contact },
  ];

  return (
    <header className="border-b-2 bg-card">
      <div className="page-wrap flex flex-wrap items-center gap-x-2 gap-y-2 py-3 md:gap-x-3">
        <a href="#vrh" className="mr-auto flex min-h-11 items-center gap-2 sm:gap-3">
          <img src="/favicon.svg" alt="" width={36} height={36} />
          <span className="whitespace-nowrap text-[17px] font-bold sm:text-[19px]">NG Consulting</span>
        </a>
        <nav
          aria-label={t.nav.label}
          className="order-last flex w-full justify-between font-medium md:order-none md:mr-3 md:w-auto md:gap-6"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center underline-offset-[6px] hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
