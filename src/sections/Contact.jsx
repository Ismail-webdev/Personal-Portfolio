import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, MapPin, Linkedin, MessageCircle } from "lucide-react";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "../data/contact";

import ContactForm from "../components/ContactForm";

const Contact = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t("contact.info.emailLabel"),
      value: "ismail@ismailali.dev",
      href: "mailto:ismail@ismailali.dev",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: WHATSAPP_DISPLAY,
      href: WHATSAPP_URL,
      external: true,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/ismailali082",
      href: "https://linkedin.com/in/ismailali082",
      external: true,
    },
    {
      icon: MapPin,
      label: t("contact.info.locationLabel"),
      value: t("contact.info.locationValue"),
    },
  ];

  return (
    <section id="contact" className="section-padding bg-primary-800">
      <div className="container-custom lg:px-0 px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t("contact.title")}
            </h2>
            <p className="text-lg text-primary-300 max-w-2xl mx-auto">
              {t("contact.subtitle")}
            </p>
            <div className="w-24 h-1 bg-accent-600 mx-auto mt-4 rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  {t("contact.info.title")}
                </h3>
                <p className="text-primary-300 mb-8 leading-relaxed">
                  {t("contact.info.description")}
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <motion.div
                    key={info.label}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-4 bg-primary-900 rounded-lg border border-primary-700 hover:border-accent-600 transition-all duration-300"
                  >
                    <div className="p-3 bg-accent-600 rounded-lg">
                      <info.icon
                        size={24}
                        className="text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-primary-400 text-sm mb-1">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          {...(info.external && {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          })}
                          dir="ltr"
                          className="text-white hover:text-accent-400 transition-colors duration-300"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={itemVariants}
              className="bg-primary-900/60 border border-primary-700 rounded-2xl p-6 sm:p-8 shadow-xl"
            >
              <ContactForm />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
