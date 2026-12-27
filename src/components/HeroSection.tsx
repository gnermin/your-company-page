import { useLang } from "@/i18n/LanguageContext";

const button = "inline-flex min-h-12 items-center rounded-md px-5 font-semibold";

const HeroSection = () => {
  const { t } = useLang();

  return (
    <section className="page-wrap grid items-center gap-x-14 gap-y-5 pb-11 pt-12 md:grid-cols-2">
      <h1 className="text-balance text-[clamp(2.5rem,4.8vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.025em]">
        {t.hero.title}
      </h1>
      <div>
        <p className="text-[19px] text-muted-foreground">{t.hero.desc}</p>
        <div className="mt-[22px] flex flex-wrap gap-3">
          <a href="#projekti" className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}>
            {t.hero.ctaPrimary}
          </a>
          <a href="#kontakt" className={`${button} border-2 hover:bg-secondary`}>
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
