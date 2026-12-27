import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLang();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-5 text-center">
      <h1 className="text-[30px] font-bold leading-tight">{t.notFound.title}</h1>
      <a href="/" className="font-semibold text-primary underline underline-offset-4">
        {t.notFound.home}
      </a>
    </main>
  );
};

export default NotFound;
