import React, { useState, useEffect } from "react";
import {
  MapPin,
  Calendar,
  Award,
  BadgeCheck,
  Target,
  Zap,
  Heart,
  Code,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    certifications: 0,
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { about, personal } = portfolioData;

  const translations = {
    en: {
      section: "PROFESSIONAL PROFILE",
      title: "About Me",
      tagline:
        about.tagline ||
        "Passionate developer crafting digital experiences with modern technologies.",
      who: "Who Am I?",
      core: "Core Values",
      experienceJourney: "Experience Journey",
      location: "Location",
      experience: "Experience",
      projects: "Projects",
      certifications: "Certifications",
      years: "Years",
      completed: "Completed",
      values: [
        "Problem Solving",
        "Creative Thinking",
        "Team Collaboration",
        "Continuous Learning",
      ],
    },
    fr: {
      section: "PROFIL PROFESSIONNEL",
      title: "À propos de moi",
      tagline:
        about.tagline_fr ||
        "Développeuse passionnée créant des expériences numériques modernes et intuitives.",
      who: "Qui suis-je ?",
      core: "Valeurs fondamentales",
      experienceJourney: "Parcours professionnel",
      location: "Localisation",
      experience: "Expérience",
      projects: "Projets",
      certifications: "Certifications",
      years: "Années",
      completed: "Réalisés",
      values: [
        "Résolution de problèmes",
        "Esprit créatif",
        "Travail d’équipe",
        "Apprentissage continu",
      ],
    },
  };

  const t = translations[language];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.1 }
    );
    const section = document.getElementById("about");
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const animateCounters = () => {
    const targets = {
      experience: personal.yearsOfExperience,
      projects: personal.projectsCompleted,
      certifications: personal.certifications || 4,
    };
    const duration = 2000;
    const steps = 100;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const easeOutQuad = (t) => t * (2 - t);
      const progress = easeOutQuad(currentStep / steps);

      setCounters({
        experience: Math.floor(targets.experience * progress),
        projects: Math.floor(targets.projects * progress),
        certifications: Math.floor(targets.certifications * progress),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, stepDuration);
  };

  const styles = {
    timeline: theme === "dark" ? "bg-accent/30" : "bg-black/20",
    circle: theme === "dark" ? "bg-primary" : "bg-black",
  };

  const contentStyles =
    theme === "light"
      ? {
          bg: "bg-white",
          border: "border-black/10",
          text: "text-black",
          secondary: "text-black/70",
          accent: "bg-black/10",
          hover: "hover:bg-black/5",
        }
      : {
          bg: "bg-secondary",
          border: "border-color",
          text: "text-primary",
          secondary: "text-secondary",
          accent: "bg-secondary",
          hover: "hover:bg-tertiary",
        };

  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 bg-primary overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 animate-gradient-slow"
          style={{
            background:
              theme === "dark"
                ? "linear-gradient(135deg, rgba(var(--accent-rgb), 0.05), transparent, rgba(var(--accent-rgb), 0.1))"
                : "linear-gradient(135deg, rgba(0,0,0,0.03), transparent, rgba(0,0,0,0.05))",
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-3xl transition-all duration-500"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: "translate(-50%, -50%)",
            background:
              theme === "dark"
                ? "radial-gradient(circle, var(--accent-color) 0%, transparent 70%)"
                : "radial-gradient(circle, #000000 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span
            className={`inline-block mb-4 px-4 py-2 ${contentStyles.bg} ${contentStyles.border} text-primary rounded-lg text-sm font-medium`}
          >
            {t.section}
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${contentStyles.text} mb-4`}
          >
            {t.title}
          </h2>
          <div
            className={`w-20 sm:w-24 h-1 ${
              theme === "dark" ? "bg-color" : "bg-black"
            } rounded-full mx-auto mb-6`}
          />
          <p
            className={`${contentStyles.secondary} text-base sm:text-lg max-w-2xl mx-auto`}
          >
            {t.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <div
            className={`space-y-8 transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <div
              className={`${contentStyles.bg} ${contentStyles.border} p-6 sm:p-8 rounded-xl`}
            >
              <h3
                className={`text-xl sm:text-2xl font-bold ${contentStyles.text} mb-6 flex items-center gap-2`}
              >
                <span className={`w-3 h-3 rounded-full ${styles.circle}`} />
                {t.who}
              </h3>
              <div className="space-y-4 text-sm sm:text-base">
                {about.description[language].split("\n").map((text, i) => (
                  <p
                    key={i}
                    className={`${contentStyles.secondary} leading-relaxed`}
                  >
                    {text.trim()}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
              {[
                { icon: MapPin, label: t.location, value: personal.location },
                {
                  icon: Calendar,
                  label: t.experience,
                  value: `${counters.experience}+ ${t.years}`,
                },
                {
                  icon: Award,
                  label: t.projects,
                  value: `${counters.projects}+ ${t.completed}`,
                },
                {
                  icon: BadgeCheck,
                  label: t.certifications,
                  value: `${counters.certifications}`,
                },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className={`${contentStyles.bg} ${contentStyles.border} p-4 sm:p-5 rounded-lg ${contentStyles.hover} transition-colors group`}
                  >
                    <Icon
                      size={20}
                      className={`${contentStyles.text} mb-2 group-hover:scale-110 transition-transform`}
                    />
                    <p
                      className={`${contentStyles.secondary} text-xs sm:text-sm`}
                    >
                      {stat.label}
                    </p>
                    <p
                      className={`${contentStyles.text} font-semibold text-sm sm:text-lg`}
                    >
                      {stat.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div
              className={`${contentStyles.bg} ${contentStyles.border} p-6 sm:p-8 rounded-xl`}
            >
              <h3
                className={`text-xl sm:text-2xl font-bold ${contentStyles.text} mb-6 flex items-center gap-2`}
              >
                <span className={`w-3 h-3 rounded-full ${styles.circle}`} />
                {t.core}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.values.map((name, idx) => {
                  const icons = [Target, Zap, Heart, Code];
                  const Icon = icons[idx];
                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-4 ${contentStyles.accent} ${contentStyles.hover} p-4 rounded-lg ${contentStyles.border} transition-colors`}
                    >
                      <Icon size={18} className={`${contentStyles.text}`} />
                      <span
                        className={`${contentStyles.secondary} text-sm font-medium`}
                      >
                        {name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            <div
              className={`${contentStyles.bg} ${contentStyles.border} p-6 sm:p-8 rounded-xl h-full`}
            >
              <h3
                className={`text-xl sm:text-2xl font-bold ${contentStyles.text} mb-6 sm:mb-8 flex items-center gap-2`}
              >
                <span className={`w-3 h-3 rounded-full ${styles.circle}`} />
                {t.experienceJourney}
              </h3>
              <div className="space-y-6 relative">
                <div
                  className={`absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 ${styles.timeline}`}
                />
                {about.experience.map((exp, idx) => (
                  <div key={idx} className="relative pl-8 sm:pl-10">
                    <div
                      className={`absolute left-0 top-1 w-3 h-3 rounded-full ${styles.circle} z-10`}
                    />
                    <div
                      className={`${contentStyles.accent} ${contentStyles.hover} p-4 sm:p-6 rounded-lg ${contentStyles.border} transition-colors`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-2">
                        <div>
                          <h4
                            className={`font-semibold ${contentStyles.text} text-base sm:text-lg`}
                          >
                            {exp.position[language]}
                          </h4>
                          <p className={`${contentStyles.secondary}`}>
                            {exp.company}
                          </p>
                        </div>
                        <span
                          className={`text-xs sm:text-sm ${contentStyles.secondary} ${contentStyles.bg} px-3 py-1 rounded-full self-start ${contentStyles.border}`}
                        >
                          {exp.duration[language]}
                        </span>
                      </div>
                      <p
                        className={`${contentStyles.secondary} text-sm sm:text-base mb-3`}
                      >
                        {exp.description[language]}
                      </p>
                      {exp.technologies && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {exp.technologies.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className={`text-xs ${contentStyles.secondary} ${contentStyles.bg} px-3 py-1 rounded-full ${contentStyles.border}`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
