"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  practiceArea: z.string().min(1),
  language: z.string().min(1),
  message: z.string().min(10),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const t = useTranslations("Contact.form");
  const tPA = useTranslations("PracticeAreas");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormData) {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClasses =
    "w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy">
          {t("name")} *
        </label>
        <input id="name" {...register("name")} className={inputClasses} />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy">
            {t("email")} *
          </label>
          <input id="email" type="email" {...register("email")} className={inputClasses} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-navy">
            {t("phone")}
          </label>
          <input id="phone" type="tel" {...register("phone")} className={inputClasses} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="practiceArea" className="mb-1 block text-sm font-medium text-navy">
            {t("practiceArea")} *
          </label>
          <select id="practiceArea" {...register("practiceArea")} className={inputClasses}>
            <option value="">{t("selectArea")}</option>
            <option value="internationalTrade">{tPA("internationalTrade.title")}</option>
            <option value="ipTech">{tPA("ipTech.title")}</option>
            <option value="corporateBusiness">{tPA("corporateBusiness.title")}</option>
            <option value="generalLegal">{tPA("generalLegal.title")}</option>
          </select>
          {errors.practiceArea && <p className="mt-1 text-sm text-red-600">{errors.practiceArea.message}</p>}
        </div>
        <div>
          <label htmlFor="language" className="mb-1 block text-sm font-medium text-navy">
            {t("language")} *
          </label>
          <select id="language" {...register("language")} className={inputClasses}>
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-navy">
          {t("message")} *
        </label>
        <textarea id="message" rows={5} {...register("message")} className={inputClasses} />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-teal-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-teal disabled:opacity-60"
      >
        {status === "sending" ? t("sending") : t("submit")}
      </button>

      {status === "success" && (
        <p className="rounded-lg bg-green-50 p-3 text-center text-sm text-green-700">{t("success")}</p>
      )}
      {status === "error" && (
        <p className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-700">{t("error")}</p>
      )}
    </form>
  );
}
