import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaWordpress,
  FaGit,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiWoo,
  SiShopify,
  SiElementor,
  SiSquarespace,
  SiFigma,
  SiNextdotjs,
  SiTypescript,
} from "react-icons/si";
import { Sparkles } from "lucide-react";

const Skills = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    {
      name: "HTML5",
      color: "from-orange-500 to-orange-600",
      icon: <FaHtml5 />,
    },
    {
      name: "CSS3",
      color: "from-blue-500 to-blue-600",
      icon: <FaCss3Alt />,
    },
    {
      name: "JavaScript",
      color: "from-yellow-500 to-yellow-600",
      icon: <FaJs />,
    },
    {
      name: "React.js",
      color: "from-cyan-500 to-cyan-600",
      icon: <FaReact />,
    },
    {
      name: "WordPress",
      color: "from-blue-700 to-blue-800",
      icon: <FaWordpress />,
    },
    {
      name: "WooCommerce",
      color: "from-purple-500 to-purple-600",
      icon: <SiWoo />,
    },
    {
      name: "Elementor",
      color: "from-pink-600 to-rose-700",
      icon: <SiElementor />,
    },
    {
      name: "Shopify",
      color: "from-green-600 to-green-700",
      icon: <SiShopify />,
    },
    {
      name: "Squarespace",
      color: "from-gray-700 to-gray-800",
      icon: <SiSquarespace />,
    },
    {
      name: "TailwindCSS",
      color: "from-teal-500 to-teal-600",
      icon: <SiTailwindcss />,
    },
    {
      name: "Figma",
      color: "from-pink-500 to-pink-600",
      icon: <SiFigma />,
    },
    {
      name: "Git",
      color: "from-gray-600 to-gray-700",
      icon: <FaGit />,
    },
    {
      name: "Next.js",
      icon: <SiNextdotjs />,
      color: "from-amber-500 to-orange-500",
      learning: true,
    },
    {
      name: "TypeScript",
      icon: <SiTypescript />,
      color: "from-emerald-500 to-teal-500",
      learning: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const coreSkills = skills.filter((skill) => !skill.learning);
  const learningSkills = skills.filter((skill) => skill.learning);

  return (
    <section
      id="skills"
      className="section-padding bg-primary-900 border-t border-primary-800"
    >
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t("skills.title")}
            </h2>
            <p className="text-lg text-primary-300 max-w-2xl mx-auto">
              {t("skills.subtitle")}
            </p>
            <div className="w-24 h-1 bg-accent-600 mx-auto mt-4 rounded-full" />
          </motion.div>

          {/* Skills used professionally: names always visible (no hover-only tooltips) */}
          <motion.ul
            variants={itemVariants}
            className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {coreSkills.map((skill) => (
              <motion.li
                key={skill.name}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-3 rounded-xl border border-primary-700 bg-primary-800 p-4 sm:p-5 transition-colors duration-300 hover:border-accent-600"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${skill.color} text-2xl text-white shadow-md`}
                >
                  {skill.icon}
                </span>
                <span className="text-sm font-medium text-primary-200 text-center">
                  {skill.name}
                </span>
              </motion.li>
            ))}
          </motion.ul>

          {/* Learning: visually separate from professional experience, on purpose */}
          <motion.div
            variants={itemVariants}
            className="mt-10 rounded-2xl border border-dashed border-primary-600 bg-primary-800/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6"
          >
            <div className="md:flex-1">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Sparkles
                  size={18}
                  className="text-accent-400"
                  aria-hidden="true"
                />
                {t("skills.alwaysLearningTitle")}
              </h3>
              <p className="mt-2 text-primary-300 leading-relaxed">
                {t("skills.alwaysLearningText")}
              </p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {learningSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-2 rounded-lg border border-primary-600 px-3 py-2 text-sm text-primary-200"
                >
                  <span aria-hidden="true" className="text-lg">
                    {skill.icon}
                  </span>
                  {skill.name}
                  <span className="text-xs text-accent-400">
                    {t("skills.learning")}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
