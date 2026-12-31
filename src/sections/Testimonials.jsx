import React from "react";
import { useTranslation } from "react-i18next";
import { Quote } from "lucide-react";
import { testimonials } from "../data/testimonials";

// Real recommendations only (see src/data/testimonials.js).
// Quotes stay in the reviewer's own words, so they are not translated.
const Testimonials = () => {
  const { t } = useTranslation();

  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section-padding bg-primary-900 pt-0">
      <div className="container-custom lg:px-0 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t("testimonials.title")}
            </h2>
            <div className="w-24 h-1 bg-accent-600 mx-auto mt-4 rounded-full" />
          </div>

          <ul
            className={`grid gap-6 ${testimonials.length > 1 ? "md:grid-cols-2" : ""}`}
          >
            {testimonials.map((review) => (
              <li
                key={review.name}
                className="rounded-xl border border-primary-700 bg-primary-800 p-6 md:p-8 shadow-lg"
              >
                <Quote
                  size={28}
                  aria-hidden="true"
                  className="mb-4 text-accent-400"
                />
                <blockquote
                  lang="en"
                  dir="ltr"
                  className="mb-5 text-lg leading-relaxed text-primary-200"
                >
                  “{review.quote}”
                </blockquote>
                <p className="font-semibold text-white" dir="ltr">
                  {review.link ? (
                    <a
                      href={review.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent-300 underline decoration-primary-600 underline-offset-4"
                    >
                      {review.name}
                      <span className="sr-only">
                        {" "}
                        ({t("testimonials.opensNewTab")})
                      </span>
                    </a>
                  ) : (
                    review.name
                  )}
                </p>
                <p className="text-sm text-primary-400" dir="ltr">
                  {[review.role, review.company].filter(Boolean).join(", ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
