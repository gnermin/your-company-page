import { useLang } from "@/i18n/LanguageContext";

const ServicesSection = () => {
  const { t } = useLang();

  return (
    <section id="usluge" className="border-t-2 bg-secondary">
      <div className="page-wrap pb-16 pt-14">
        <h2 className="text-[30px] font-bold leading-tight tracking-[-0.01em]">{t.services.title}</h2>
        <div className="mt-7 grid gap-x-14 gap-y-8 md:grid-cols-2">
          {t.services.items.map((item) => (
            <div key={item.t}>
              <h3 className="text-[19px] font-semibold leading-tight">{item.t}</h3>
              <p className="mt-1.5 text-muted-foreground">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
