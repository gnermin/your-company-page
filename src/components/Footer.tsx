import { useLang } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLang();
  const link = "underline-offset-4 hover:underline";

  return (
    <footer className="bg-band text-[15px] text-band-foreground">
      <div className="page-wrap flex flex-wrap justify-between gap-x-6 gap-y-2 py-[22px]">
        <span>{t.footer.rights}</span>
        <span>
          {t.footer.maps}: ©{" "}
          <a className={link} href="https://www.openstreetmap.org/copyright">
            OpenStreetMap
          </a>
          , OpenMapTiles, OpenFreeMap
        </span>
        <a className={link} href="#vrh">
          {t.footer.top}
        </a>
      </div>
    </footer>
  );
};

export default Footer;
