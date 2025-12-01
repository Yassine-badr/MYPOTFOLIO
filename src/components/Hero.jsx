import React, { useState, useEffect } from "react";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { personal, social } = portfolioData;
  const { theme } = useTheme();
  const { language } = useLanguage();

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) aboutSection.scrollIntoView({ behavior: "smooth" });
  };

  const texts = {
    en: {
      available: "Available for work",
      greeting: `Hi, I'm `,
      download: "Download CV",
      view: "View Projects",
      connect: "Connect:",
    },
    fr: {
      available: "Disponible pour travailler",
      greeting: `Bonjour, je suis `,
      download: "Télécharger le CV",
      view: "Voir les projets",
      connect: "Réseaux :",
    },
  };

  const lightBlackStyle = {
    mouseGlow: "radial-gradient(circle, #000000 0%, transparent 70%)",
    accentBorder: "border-black/20",
    accentBg: "bg-black/30",
    accentBlur: "bg-black/5",
    waveVia:
      "linear-gradient(to right, transparent, rgba(0,0,0,0.1), transparent)",
    gridColor: "text-gray-400",
    profileDots: "bg-black",
    profileBorder30: "border-black/30",
    profileBorder20: "border-black/20",
  };

  const darkStyle = {
    mouseGlow:
      "radial-gradient(circle, var(--accent-color) 0%, transparent 70%)",
    accentBorder: "border-accent/20",
    accentBg: "bg-accent/30",
    accentBlur: "bg-accent/5",
    waveVia: "bg-gradient-to-r from-transparent via-accent/20 to-transparent",
    gridColor: "text-secondary",
    profileDots: "bg-accent",
    profileBorder30: "border-accent/30",
    profileBorder20: "border-accent/20",
  };

  const styles = theme === "light" ? lightBlackStyle : darkStyle;

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-primary"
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-secondary/80 border border-color px-4 py-2 rounded-full backdrop-blur-sm shadow-sm">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-primary text-sm font-medium">
                {texts[language].available}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-primary">
              {texts[language].greeting}
              <span className="text-accent font-bold">{personal.name}</span>
            </h1>

            <p className="text-base sm:text-lg text-secondary max-w-xs sm:max-w-md md:max-w-lg leading-relaxed">
              {personal.bio[language]}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full">
              <a
                href={personal.resume}
                download
                className="w-full sm:w-auto group bg-accent hover:bg-primary text-primary hover:text-accent px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-accent/25 transform hover:-translate-y-1 border-2 border-accent"
              >
                <Download size={20} className="group-hover:animate-bounce" />
                {texts[language].download}
              </a>

              <button
                onClick={scrollToAbout}
                className="w-full sm:w-auto group bg-secondary hover:bg-tertiary text-primary hover:text-accent px-6 py-3 rounded-xl font-semibold border border-color hover:border-accent flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1"
              >
                {texts[language].view}
                <ArrowDown size={20} className="group-hover:animate-bounce" />
              </button>
            </div>

            {/* === Réseaux sociaux === */}
            <div className="flex items-center gap-4 pt-8 flex-wrap">
              <span className="text-secondary text-sm w-full sm:w-auto">
                {texts[language].connect}
              </span>
              <div className="flex gap-4 flex-wrap">
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-all p-2 rounded-lg bg-secondary hover:bg-tertiary border border-color hover:border-accent w-10 h-10 flex items-center justify-center hover:scale-110 shadow-sm"
                >
                  <Github size={22} />
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-all p-2 rounded-lg bg-secondary hover:bg-tertiary border border-color hover:border-accent w-10 h-10 flex items-center justify-center hover:scale-110 shadow-sm"
                >
                  <Linkedin size={22} />
                </a>
              </div>
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 flex justify-center ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="w-11/12 sm:w-4/5 md:w-full max-w-md relative">
              <div className="relative overflow-hidden rounded-2xl border-2 border-color shadow-2xl group">
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
