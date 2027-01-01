import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactSchema } from "../validation/contactSchema";

// Contact form used on the homepage and on /white-label.
// Messages go to /api/send-email (delivered to the inbox set in Vercel).
// lang: force a language for the labels (the /white-label page is English-only).
const ContactForm = ({
  idPrefix = "contact",
  lang,
  defaultSubject = "",
  messagePlaceholder,
}) => {
  const { t: pageT, i18n } = useTranslation();
  const t = lang ? i18n.getFixedT(lang) : pageT;

  // keeps your existing success / error message UI
  const [formStatus, setFormStatus] = useState({
    type: null,
    message: "",
  });

  // NEW — React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: { subject: defaultSubject },
  });

  // NEW — Submit to serverless function
  const onSubmit = async (data) => {
    setFormStatus({ type: null, message: "" });

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setFormStatus({
          type: "success",
          message: t("contact.form.success"),
        });
        reset({ subject: defaultSubject });
      } else {
        setFormStatus({
          type: "error",
          message: t("contact.form.error"),
        });
      }
    } catch {
      setFormStatus({
        type: "error",
        message: t("contact.form.error"),
      });
    }

    setTimeout(() => {
      setFormStatus({ type: null, message: "" });
    }, 5000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Name */}
      <div>
        <label
          htmlFor={`${idPrefix}-name`}
          className="block text-white font-medium mb-2"
        >
          {t("contact.form.name")}
        </label>
        <input
          type="text"
          id={`${idPrefix}-name`}
          {...register("name")}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
          className="w-full px-4 py-3 bg-primary-900 border border-primary-700 rounded-lg text-white placeholder-primary-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/30 aria-[invalid=true]:border-red-500 transition-colors duration-300"
          placeholder={t("contact.form.namePlaceholder")}
        />
        {errors.name && (
          <p
            id={`${idPrefix}-name-error`}
            role="alert"
            className="text-red-400 text-sm mt-1"
          >
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className="block text-white font-medium mb-2"
        >
          {t("contact.form.email")}
        </label>
        <input
          type="email"
          id={`${idPrefix}-email`}
          {...register("email")}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={
            errors.email ? `${idPrefix}-email-error` : undefined
          }
          className="w-full px-4 py-3 bg-primary-900 border border-primary-700 rounded-lg text-white placeholder-primary-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/30 aria-[invalid=true]:border-red-500 transition-colors duration-300"
          placeholder={t("contact.form.emailPlaceholder")}
        />
        {errors.email && (
          <p
            id={`${idPrefix}-email-error`}
            role="alert"
            className="text-red-400 text-sm mt-1"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor={`${idPrefix}-subject`}
          className="block text-white font-medium mb-2"
        >
          {t("contact.form.subject")}
        </label>
        <input
          type="text"
          id={`${idPrefix}-subject`}
          {...register("subject")}
          className="w-full px-4 py-3 bg-primary-900 border border-primary-700 rounded-lg text-white placeholder-primary-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/30 aria-[invalid=true]:border-red-500 transition-colors duration-300"
          placeholder={t("contact.form.subjectPlaceholder")}
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-white font-medium mb-2"
        >
          {t("contact.form.message")}
        </label>
        <textarea
          rows={6}
          id={`${idPrefix}-message`}
          {...register("message")}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={
            errors.message ? `${idPrefix}-message-error` : undefined
          }
          className="w-full px-4 py-3 bg-primary-900 border border-primary-700 rounded-lg text-white placeholder-primary-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/30 aria-[invalid=true]:border-red-500 transition-colors duration-300 resize-none"
          placeholder={
            messagePlaceholder || t("contact.form.messagePlaceholder")
          }
        />
        {errors.message && (
          <p
            id={`${idPrefix}-message-error`}
            role="alert"
            className="text-red-400 text-sm mt-1"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and screen readers, catches spam bots */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </label>
      </div>

      {/* Success / Error Box */}
      {formStatus.message && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-center gap-2 p-4 rounded-lg ${
            formStatus.type === "success"
              ? "bg-green-900/30 border border-green-700 text-green-300"
              : "bg-red-900/30 border border-red-700 text-red-300"
          }`}
        >
          {formStatus.type === "success" ? (
            <CheckCircle size={20} aria-hidden="true" />
          ) : (
            <AlertCircle size={20} aria-hidden="true" />
          )}
          <span className="text-sm">{formStatus.message}</span>
        </motion.div>
      )}

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full btn-primary flex items-center justify-center gap-2 text-lg disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Send size={20} aria-hidden="true" />
        {isSubmitting ? t("contact.form.sending") : t("contact.form.submit")}
      </motion.button>
    </form>
  );
};

export default ContactForm;
