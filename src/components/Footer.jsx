import React from "react";
import { Heart, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { personal, social } = portfolioData;

  const translations = {
    en: {
      about:
        "Full Stack Developer passionate about creating amazing digital experiences. Let's build something great together!",
      quickLinks: "Quick Links",
      getInTouch: "Get In Touch",
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      backToTop: "Back to Top",
      madeWith: "Made with",
      by: "by",
      rights: "All rights reserved.",
    },
    fr: {
      about:
        "Développeur Full Stack passionné par la création d'expériences digitales exceptionnelles. Construisons quelque chose de grand ensemble !",
      quickLinks: "Liens Rapides",
      getInTouch: "Restons en Contact",
      home: "Accueil",
      about: "À Propos",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
      backToTop: "Retour en Haut",
      madeWith: "Fait avec",
      by: "par",
      rights: "Tous droits réservés.",
    },
  };

  const t = translations[language];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const lightContentStyles = {
    bg: "bg-white",
    border: "border-black/10",
    text: "text-black",
    secondary: "text-black/70",
    accent: "bg-black/10",
    hover: "hover:bg-black/5",
  };

  const darkContentStyles = {
    bg: "bg-secondary",
    border: "border-color",
    text: "text-primary",
    secondary: "text-secondary",
    accent: "bg-secondary",
    hover: "hover:bg-tertiary",
  };

  const contentStyles =
    theme === "light" ? lightContentStyles : darkContentStyles;

  return (
    <footer
      className={`border-t ${
        theme === "dark" ? "border-white/20" : "border-black/20"
      } py-12`}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <section aria-labelledby="footer-about">
            <h3
              id="footer-about"
              className={`text-xl font-bold ${contentStyles.text} mb-4`}
            >
              {personal.name}
            </h3>
            <p
              className={`${contentStyles.secondary} leading-relaxed text-sm sm:text-base`}
            >
              {t.about}
            </p>
            <nav
              aria-label="Social media links"
              className="flex space-x-4 mt-4"
            >
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg ${contentStyles.bg} ${contentStyles.border} ${contentStyles.hover} transition-colors`}
                aria-label="GitHub"
              >
                <Github
                  className={`${contentStyles.text} hover:opacity-70`}
                  size={20}
                />
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg ${contentStyles.bg} ${contentStyles.border} ${contentStyles.hover} transition-colors`}
                aria-label="LinkedIn"
              >
                <Linkedin
                  className={`${contentStyles.text} hover:opacity-70`}
                  size={20}
                />
              </a>
              <a
                href={`mailto:${social.email}`}
                className={`p-2 rounded-lg ${contentStyles.bg} ${contentStyles.border} ${contentStyles.hover} transition-colors`}
                aria-label="Email"
              >
                <Mail
                  className={`${contentStyles.text} hover:opacity-70`}
                  size={20}
                />
              </a>
            </nav>
          </section>

          <section aria-labelledby="footer-quick-links">
            <h3
              id="footer-quick-links"
              className={`text-lg font-semibold ${contentStyles.text} mb-4`}
            >
              {t.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm sm:text-base">
              {[
                { id: "home", label: t.home },
                { id: "about", label: t.about },
                { id: "projects", label: t.projects },
                { id: "skills", label: t.skills },
                { id: "contact", label: t.contact },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`${
                      contentStyles.secondary
                    } hover:${contentStyles.text.replace(
                      "text-",
                      "text-"
                    )} transition-colors text-left w-full`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-contact-info">
            <h3
              id="footer-contact-info"
              className={`text-lg font-semibold ${contentStyles.text} mb-4`}
            >
              {t.getInTouch}
            </h3>
            <address className="not-italic space-y-2 text-sm sm:text-base mb-6">
              <p className={`${contentStyles.secondary}`}>
                <a
                  href={`mailto:${personal.email}`}
                  className={`hover:${contentStyles.text.replace(
                    "text-",
                    "text-"
                  )}`}
                >
                  {personal.email}
                </a>
              </p>
              <p className={`${contentStyles.secondary}`}>
                <a
                  href={`tel:${personal.phone}`}
                  className={`hover:${contentStyles.text.replace(
                    "text-",
                    "text-"
                  )}`}
                >
                  {personal.phone}
                </a>
              </p>
              <p className={`${contentStyles.secondary}`}>
                {personal.location}
              </p>
            </address>
            <button
              onClick={scrollToTop}
              className={`border-2 px-5 py-2 rounded-lg font-medium transition-all w-full sm:w-auto ${
                theme === "dark"
                  ? "border-white text-white hover:bg-gray-700"
                  : "border-black text-black hover:bg-gray-100"
              }`}
            >
              {t.backToTop}
            </button>
          </section>
        </div>

        <div
          className={`border-t ${
            theme === "dark" ? "border-white/20" : "border-black/20"
          } mt-12 pt-8 text-center text-sm sm:text-base`}
        >
          <p
            className={`${contentStyles.secondary} flex flex-col sm:flex-row items-center justify-center gap-2`}
          >
            {t.madeWith}{" "}
            <Heart
              className={`${contentStyles.text}`}
              size={16}
              aria-hidden="true"
            />{" "}
            {t.by} {personal.name} • © {new Date().getFullYear()} {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
