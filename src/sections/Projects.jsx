import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import CardFacts from "../components/CardFacts";
import {
  ExternalLink,
  Github,
  FileText,
  Clapperboard,
  Compass,
  LayoutTemplate,
} from "lucide-react";

const Projects = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Real projects only. Leave github/demo empty ("") until a link exists:
  // empty links are hidden, so no button points to "#".
  // TODO: add repo and live URLs when BoxOfficeBuddy and Explorer Guide are rebuilt.
  // Client work lives in the Case Studies section; this section shows React projects.
  // BoxOfficeBuddy (2) and Explorer Guide (3) are hidden until their rebuilds are live:
  // add them back to this list then, with problem/role/result text.
  const projects = [5, 4].map((n) => ({
    id: `project${n}`,
    title: t(`projects.items.project${n}.title`),
    status: t(`projects.items.project${n}.status`),
    problem: t(`projects.items.project${n}.problem`),
    role: t(`projects.items.project${n}.role`),
    result: t(`projects.items.project${n}.result`),
  }));
  const details = {
    project5: {
      icon: Compass,
      image: "/projects/safina.webp",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      github: "",
      demo: "https://safinasa.com/",
    },
    // image: add a screenshot path (e.g. "/projects/boxofficebuddy.webp") to replace the icon banner
    project2: {
      icon: Clapperboard,
      image: "",
      technologies: ["React", "Tailwind CSS", "React Router", "TMDB API"],
      github: "",
      demo: "",
    },
    project3: {
      icon: Compass,
      image: "",
      technologies: ["React", "Firebase", "Tailwind CSS", "React Router"],
      github: "",
      demo: "",
    },
    project4: {
      icon: LayoutTemplate,
      image: "/case-studies/portfolio.webp",
      caseStudy: "/case-studies/portfolio",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "i18next"],
      github: "https://github.com/Ismail-webdev/Personal-Portfolio",
      demo: "https://ismailali.dev",
    },
  };
  projects.forEach((project) => Object.assign(project, details[project.id]));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="projects" className="section-padding bg-primary-800">
      <div className="container-custom lg:px-0 px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t("projects.title")}
            </h2>
            <p className="text-lg text-primary-300 max-w-2xl mx-auto">
              {t("projects.subtitle")}
            </p>
            <div className="w-24 h-1 bg-accent-600 mx-auto mt-4 rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="group flex flex-col bg-primary-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-primary-700"
              >
                {/* Project visual: screenshot when available, otherwise an icon banner */}
                <div className="relative h-44 overflow-hidden border-b border-primary-700 bg-gradient-to-br from-accent-900/40 via-primary-800 to-primary-900">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] [background-size:28px_28px]" />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-700/60 bg-primary-900/70 text-accent-400 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
                        <project.icon size={30} />
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="self-start inline-block mb-3 px-2.5 py-0.5 text-xs font-medium rounded-full border border-primary-700 text-accent-400">
                    {project.status}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <CardFacts
                    className="flex-1 mb-5"
                    items={[
                      [t("card.problem"), project.problem],
                      [t("card.role"), project.role],
                      [t("card.result"), project.result],
                    ]}
                  />

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary-800 text-accent-400 text-sm rounded-md border border-primary-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-3">
                    {project.caseStudy && (
                      <Link
                        to={project.caseStudy}
                        className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-primary-300 rounded-lg hover:bg-accent-600 hover:text-white transition-colors duration-300 border border-primary-700"
                      >
                        <FileText size={18} aria-hidden="true" />
                        <span className="text-sm font-medium">
                          {t("projects.caseStudy")}
                        </span>
                      </Link>
                    )}
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-primary-300 rounded-lg hover:bg-accent-600 hover:text-white transition-colors duration-300 border border-primary-700"
                      >
                        <Github size={18} />
                        <span className="text-sm font-medium">
                          {t("projects.viewCode")}
                        </span>
                      </motion.a>
                    )}
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors duration-300"
                      >
                        <ExternalLink size={18} />
                        <span className="text-sm font-medium">
                          {t("projects.viewDemo")}
                        </span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
