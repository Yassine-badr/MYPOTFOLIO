import React, { useState, useEffect } from "react";
import {
  Code,
  Database,
  Globe,
  Wrench,
  Cpu,
  GitBranch,
  Layers,
  Terminal,
  Star,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { skills } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      const skillsSection = document.getElementById("skills");
      if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
          setIsVisible(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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

  const getCategoryIcon = (category) => {
    const iconClass = "p-3 rounded-xl bg-opacity-20 backdrop-blur-sm";
    const bgColor = theme === "dark" ? "bg-black" : "bg-gray-200";
    const iconColor = theme === "dark" ? "text-gray-400" : "text-black";
    switch (category) {
      case "Frontend":
        return (
          <Globe className={`${iconClass} ${bgColor} ${iconColor}`} size={28} />
        );
      case "Backend":
        return (
          <Terminal
            className={`${iconClass} ${bgColor} ${iconColor}`}
            size={28}
          />
        );
      case "Database":
        return (
          <Database
            className={`${iconClass} ${bgColor} ${iconColor}`}
            size={28}
          />
        );
      case "DevOps":
        return (
          <GitBranch
            className={`${iconClass} ${bgColor} ${iconColor}`}
            size={28}
          />
        );
      case "Mobile":
        return (
          <Layers
            className={`${iconClass} ${bgColor} ${iconColor}`}
            size={28}
          />
        );
      case "AI/ML":
        return (
          <Cpu className={`${iconClass} ${bgColor} ${iconColor}`} size={28} />
        );
      default:
        return (
          <Code className={`${iconClass} ${bgColor} ${iconColor}`} size={28} />
        );
    }
  };

  const getCategoryColor = (category) => {
    return theme === "dark"
      ? "bg-gradient-to-r from-gray-600 to-gray-500 shadow-gray-500/30"
      : "bg-gradient-to-r from-black to-black shadow-black/30";
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden bg-primary py-20"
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
          <span
            className={`inline-block px-4 py-2 ${
              theme === "dark" ? "bg-black text-white" : "bg-white text-black"
            } rounded-full text-sm font-medium mb-4 border border-${
              theme === "dark" ? "white/20" : "black/20"
            }`}
          >
            {language === "fr" ? "MON EXPERTISE" : "MY EXPERTISE"}
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${
              theme === "dark" ? "text-white" : "text-black"
            } mb-4`}
          >
            {language === "fr" ? "Compétences Techniques" : "Technical Skills"}
          </h2>
          <div
            className={`w-20 sm:w-24 h-1.5 ${
              theme === "dark" ? "bg-black" : "bg-white"
            } rounded-full mx-auto mb-6`}
          />
          <p
            className={`${
              theme === "dark" ? "text-white/70" : "text-black/70"
            } text-base sm:text-lg max-w-2xl mx-auto`}
          >
            {language === "fr"
              ? "Les outils et technologies que j'utilise pour créer des expériences digitales exceptionnelles"
              : "The tools and technologies I use to create exceptional digital experiences"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
          {Object.entries(groupedSkills).map(
            ([category, categorySkills], categoryIndex) => (
              <div
                key={category}
                className={`rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 ${
                  theme === "dark"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                } ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${categoryIndex * 100}ms` }}
              >
                <div className="flex items-center gap-3 sm:gap-4 mb-6">
                  {getCategoryIcon(category)}
                  <div>
                    <h3
                      className={`text-xl sm:text-2xl font-bold ${
                        theme === "dark" ? "text-white" : "text-black"
                      }`}
                    >
                      {language === "fr" ? category : category}{" "}
                      {/* Optionnel: traduire les catégories */}
                    </h3>
                    <p
                      className={`${
                        theme === "dark" ? "text-white/70" : "text-black/70"
                      } text-sm flex items-center gap-1`}
                    >
                      <Star
                        size={14}
                        className={`${
                          theme === "dark" ? "text-white" : "text-black"
                        }`}
                      />
                      {categorySkills.length}{" "}
                      {language === "fr" ? "technologies" : "technologies"}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {categorySkills.map((skill, skillIndex) => (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span
                          className={`${
                            theme === "dark" ? "text-white/90" : "text-black/90"
                          } font-medium flex items-center gap-2 text-sm sm:text-base`}
                        >
                          {skill.icon && (
                            <skill.icon
                              className={`w-5 h-5 ${
                                theme === "dark" ? "text-white" : "text-black"
                              }`}
                            />
                          )}
                          {skill.name}
                        </span>
                        <span
                          className={`${
                            theme === "dark" ? "text-white/70" : "text-black/70"
                          } text-xs sm:text-sm font-mono`}
                        >
                          {skill.level}%
                        </span>
                      </div>

                      <div
                        className={`w-full ${
                          theme === "dark" ? "bg-gray-700" : "bg-gray-200"
                        } rounded-full h-2 sm:h-2.5 overflow-hidden`}
                      >
                        <div
                          className={`${getCategoryColor(
                            category
                          )} h-full rounded-full transition-all duration-1000 ease-out`}
                          style={{
                            width: isVisible ? `${skill.level}%` : "0%",
                            transitionDelay: `${skillIndex * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes gradient-slow {
          0%,
          100% {
            transform: scale(1) rotate(0deg);
          }
          50% {
            transform: scale(1.1) rotate(5deg);
          }
        }
        @keyframes float-smooth {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(10px, -10px) scale(1.05);
            opacity: 0.5;
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        .animate-gradient-slow {
          animation: gradient-slow 25s ease-in-out infinite;
        }
        .animate-float-smooth {
          animation: float-smooth 25s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Skills;
