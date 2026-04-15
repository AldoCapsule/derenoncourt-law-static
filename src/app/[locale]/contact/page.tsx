import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import GoogleCalendarButton from "@/components/ui/GoogleCalendarButton";

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 h-1 w-16 bg-gold" />
        <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-xl bg-navy p-6 text-white">
              <h2 className="mb-6 font-serif text-xl">{t("cta")}</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-gold" />
                  <div>
                    <p className="text-sm font-medium text-white/60">{t("info.email")}</p>
                    <p>contact@derelaw.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-navy/10 bg-white p-6">
              <h3 className="mb-4 font-serif text-lg text-navy">{t("cta")}</h3>
              <GoogleCalendarButton />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
