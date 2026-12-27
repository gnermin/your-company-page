import { useLang } from "@/i18n/LanguageContext";

const AboutSection = () => {
  const { t } = useLang();

  return (
    <section id="ko-smo" className="border-t-2">
      <div className="page-wrap grid gap-x-14 gap-y-5 pb-16 pt-14 md:grid-cols-2">
        <div>
          <h2 className="text-[30px] font-bold leading-tight tracking-[-0.01em]">{t.about.title}</h2>
          <p className="mt-4 text-[22px] font-semibold leading-snug">{t.about.name}</p>
          <p className="mt-1.5 max-w-[30em] text-muted-foreground">{t.about.role}</p>
        </div>
        <div className="space-y-3.5">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
