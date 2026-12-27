import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useLang } from "@/i18n/LanguageContext";

const emptyForm = { name: "", email: "", company: "", message: "" };
const fieldClass = "mt-1.5 rounded-md border-2 bg-background px-3.5 text-[17px] font-normal md:text-[17px]";
const buttonClass =
  "inline-flex min-h-12 items-center self-start rounded-md bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60";

const ContactSection = () => {
  const { t } = useLang();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const fail = (description: string) =>
    toast({ title: t.contact.errTitle, description, variant: "destructive" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      fail(t.contact.errRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      fail(t.contact.errEmail);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name.trim().slice(0, 100),
        email: form.email.trim().slice(0, 255),
        company: form.company.trim().slice(0, 100) || null,
        message: form.message.trim().slice(0, 2000),
      };

      const { error } = await supabase.from("contact_messages").insert(payload);
      if (error) throw error;

      // Poruka je već sačuvana, pa greška pri slanju emaila ne smeta posjetiocu
      supabase.functions.invoke("send-contact-email", { body: payload }).then(({ error: fnError }) => {
        if (fnError) console.error("Email notification failed:", fnError);
      });

      setSent(true);
      setForm(emptyForm);
    } catch {
      fail(t.contact.errGeneric);
    } finally {
      setLoading(false);
    }
  };

  const set = (key: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));

  return (
    <section id="kontakt" className="border-t-2">
      <div className="page-wrap grid gap-x-14 gap-y-10 pb-[72px] pt-14 md:grid-cols-2">
        <div>
          <h2 className="text-[30px] font-bold leading-tight tracking-[-0.01em]">{t.contact.title}</h2>
          <p className="mt-2.5 max-w-[28em] text-muted-foreground">{t.contact.desc}</p>
          <dl className="mt-7 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5">
            <dt className="text-muted-foreground">{t.contact.phone}</dt>
            <dd className="font-semibold">
              <a href="tel:+38762225568" className="underline-offset-4 hover:underline">
                +387 62 225 568
              </a>
            </dd>
            <dt className="text-muted-foreground">{t.contact.email}</dt>
            <dd className="break-words font-semibold">
              <a href="mailto:nermin.goran@gmail.com" className="underline-offset-4 hover:underline">
                nermin.goran@gmail.com
              </a>
            </dd>
            <dt className="text-muted-foreground">{t.contact.location}</dt>
            <dd className="font-semibold">{t.contact.locationVal}</dd>
          </dl>
        </div>

        {sent ? (
          <div role="status" className="flex flex-col items-start gap-3 self-start rounded-xl border-2 bg-card p-[22px]">
            <h3 className="text-[22px] font-semibold">{t.contact.thanks}</h3>
            <p className="text-muted-foreground">{t.contact.thanksDesc}</p>
            <button type="button" onClick={() => setSent(false)} className={buttonClass}>
              {t.contact.newMessage}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4 rounded-xl border-2 bg-card p-[22px]"
          >
            <label className="font-semibold">
              {t.contact.name}
              <Input
                value={form.name}
                onChange={set("name")}
                autoComplete="name"
                maxLength={100}
                required
                className={`${fieldClass} h-12`}
              />
            </label>
            <label className="font-semibold">
              {t.contact.email}
              <Input
                type="email"
                value={form.email}
                onChange={set("email")}
                autoComplete="email"
                maxLength={255}
                required
                className={`${fieldClass} h-12`}
              />
            </label>
            <label className="font-semibold">
              {t.contact.company}
              <Input
                value={form.company}
                onChange={set("company")}
                autoComplete="organization"
                maxLength={100}
                className={`${fieldClass} h-12`}
              />
            </label>
            <label className="font-semibold">
              {t.contact.message}
              <Textarea
                value={form.message}
                onChange={set("message")}
                rows={4}
                maxLength={2000}
                required
                className={fieldClass}
              />
            </label>
            <button type="submit" disabled={loading} className={buttonClass}>
              {loading ? t.contact.sending : t.contact.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
