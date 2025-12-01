import React, { useState, useEffect } from "react";
import { Github } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const portfolioData = {
  projects: [
    {
      id: 1,
      title: "FoodTracks",
      description:
        "Plateforme de gestion logistique avec géolocalisation, audits sécurité alimentaire & notifications temps réel",
      image: "/images/foodtracks.png",
      technologies: ["Spring Boot", "Angular", "Ionic", "PostgreSQL", "Stripe"],
      githubUrl: "https://github.com/yassinebadr/foodtracks",
      featured: true,
      type: "fullstack",
      deployed: true,
    },
    {
      id: 2,
      title: "BeecomeTalent",
      description:
        "Système RH complet: tests psychométriques, IA générative pour rapports personnalisés & admin dashboard",
      image: "/images/becometalent.png",
      technologies: ["Angular", "Prisma", "PostgreSQL", "LangChain", "OpenAI"],
      githubUrl: "https://github.com/yassinebadr/becometalent",
      featured: true,
      type: "ai",
      deployed: true,
    },
    {
      id: 3,
      title: "Assabil Distribution",
      description:
        "Solution complète distribution: gestion stocks, commandes & reporting avancé",
      image: "/images/assabil.png",
      technologies: ["Angular", "Spring Boot", "PostgreSQL"],
      githubUrl: "https://github.com/yassinebadr/assabil",
      featured: true,
      type: "fullstack",
      deployed: true,
    },
    {
      id: 4,
      title: "Test Management System",
      description:
        "Application RH supportant 6 types de tests avec automatisation & visualisation graphique",
      image: "/images/testmgmt.png",
      technologies: ["Angular", "Spring Boot", "PostgreSQL"],
      githubUrl: "https://github.com/yassinebadr/testmgmt",
      featured: false,
      type: "fullstack",
      deployed: true,
    },
    {
      id: 5,
      title: "RAG System",
      description:
        "Retrieval-Augmented Generation avec vector stores & modèles IA spécialisés",
      image: "/images/rag-system.png",
      technologies: ["Python", "Flask", "Angular", "ChromaDB", "LangChain"],
      githubUrl: "https://github.com/yassinebadr/rag-system",
      featured: true,
      type: "ai",
      deployed: false,
    },
    {
      id: 6,
      title: "Health Blockchain",
      description:
        "Simulation blockchain santé: registres patients sécurisés & smart contracts",
      image: "/images/health-blockchain.png",
      technologies: ["Java JEE", "HTML/CSS", "PostgreSQL"],
      githubUrl: "https://github.com/yassinebadr/health-blockchain",
      featured: false,
      type: "fullstack",
      deployed: false,
    },
    {
      id: 7,
      title: "Smart Health Dashboard",
      description:
        "Data warehouse & BI solution pour établissements de santé avec tarification dynamique",
      image: "/images/smart-health.png",
      technologies: ["Angular", "Flask", "PostgreSQL", "MinIO", "Keycloak"],
      githubUrl: "https://github.com/yassinebadr/smart-health",
      featured: false,
      type: "fullstack",
      deployed: true,
    },
  ],
};

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { projects } = portfolioData;

  const filteredProjects =
    filter === "all"
      ? projects
      : filter === "featured"
      ? projects.filter((p) => p.featured)
      : filter === "ai"
      ? projects.filter((p) => p.type === "ai")
      : projects.filter((p) => p.type === "fullstack");

  const lightStyles = {
    bg: "bg-white",
    text: "text-black",
    secondary: "text-black/70",
    border: "border-black/10",
    hover: "hover:bg-black/5",
    badgeFeatured: "bg-black text-white",
    badgeLive: "bg-green-500 text-white",
  };

  const darkStyles = {
    bg: "bg-secondary",
    text: "text-primary",
    secondary: "text-secondary",
    border: "border-color",
    hover: "hover:bg-tertiary",
    badgeFeatured: "bg-accent text-primary",
    badgeLive: "bg-green-500 text-white",
  };

  const styles = theme === "light" ? lightStyles : darkStyles;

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

  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden py-20"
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
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full border animate-float-smooth ${
              theme === "dark" ? "border-accent/20" : "border-black/20"
            }`}
            style={{
              width: `${Math.random() * 80 + 40}px`,
              height: `${Math.random() * 80 + 40}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${styles.text}`}
          >
            {language === "fr" ? "Mes Projets" : "My Projects"}
          </h2>
        </div>

        <div className="flex justify-center mb-10">
          {["all", "featured", "ai", "fullstack"].map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`px-4 py-2 rounded-lg text-sm font-medium mx-1 border ${
                styles.border
              } transition-all duration-200 ${
                filter === option
                  ? `${styles.text} bg-black/10`
                  : styles.secondary
              }`}
            >
              {language === "fr"
                ? option === "all"
                  ? "Tous"
                  : option === "featured"
                  ? "En vedette"
                  : option === "ai"
                  ? "IA"
                  : "Full Stack"
                : option === "all"
                ? "All"
                : option === "featured"
                ? "Featured"
                : option === "ai"
                ? "AI"
                : "Full Stack"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`p-6 rounded-xl border ${styles.border} ${styles.bg} ${styles.hover}`}
            >
              <div className="flex justify-between items-start mb-3">
                <h3
                  className={`text-lg sm:text-xl font-semibold ${styles.text}`}
                >
                  {project.title}
                </h3>
                <div className="flex gap-2">
                  {project.featured && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${styles.badgeFeatured}`}
                    >
                      ★ {language === "fr" ? "Vedette" : "Featured"}
                    </span>
                  )}
                  {project.deployed && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${styles.badgeLive}`}
                    >
                      {language === "fr" ? "En ligne" : "Live"}
                    </span>
                  )}
                </div>
              </div>
              <p className={`${styles.secondary} mb-3 text-sm sm:text-base`}>
                {project.description[language]}
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1.5 rounded-full text-xs ${styles.secondary} border ${styles.border}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient-slow {
          0%,
          100% {
            transform: scale(1) rotate(0deg);
          }
          50% {
            transform: scale(1.1) rotate(5deg);
          }
        }
        .animate-gradient-slow {
          animation: gradient-slow 25s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Projects;
