import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Home,
  User,
  Code,
  Mail,
  FileText,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext"; 

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  const menuItems = {
    fr: [
      { id: "home", label: "Accueil", icon: Home },
      { id: "about", label: "À propos", icon: User },
      { id: "projects", label: "Projets", icon: Code },
      { id: "skills", label: "Compétences", icon: FileText },
      { id: "contact", label: "Contact", icon: Mail },
    ],
    en: [
      { id: "home", label: "Home", icon: Home },
      { id: "about", label: "About", icon: User },
      { id: "projects", label: "Projects", icon: Code },
      { id: "skills", label: "Skills", icon: FileText },
      { id: "contact", label: "Contact", icon: Mail },
    ],
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const current = menuItems[language].find((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current.id);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [language]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? theme === "dark"
            ? "bg-primary border-b border-color py-3"
            : "bg-white/95 border-b border-black/10 py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div>
          <img
            src={theme === "dark" ? "/logoblack.png" : "/logowithe.png"}
            alt="Logo"
            className="h-10 w-auto"
          />
        </div>

        <div className="hidden md:flex items-center gap-1">
          {menuItems[language].map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? theme === "dark"
                      ? "text-primary border-b-2 border-primary bg-secondary"
                      : "text-black border-b-2 border-black bg-black/10"
                    : theme === "dark"
                    ? "text-secondary hover:text-primary hover:bg-secondary"
                    : "text-black/70 hover:text-black hover:bg-black/5"
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className={`p-2.5 rounded-lg transition-all duration-200 ${
              theme === "dark"
                ? "text-secondary hover:text-primary hover:bg-secondary border border-color"
                : "text-black/70 hover:text-black hover:bg-black/5 border border-black/20"
            }`}
            aria-label="Changer la langue"
          >
            {language === "fr" ? "🇫🇷" : "🇬🇧"}
          </button>

          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-lg transition-all duration-200 ${
              theme === "dark"
                ? "text-secondary hover:text-primary hover:bg-secondary border border-color"
                : "text-black/70 hover:text-black hover:bg-black/5 border border-black/20"
            }`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2.5 rounded-lg transition-all duration-200 ${
                theme === "dark"
                  ? "text-secondary hover:text-primary hover:bg-secondary border border-color"
                  : "text-black/70 hover:text-black hover:bg-black/5 border border-black/20"
              }`}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`mt-2 mx-4 rounded-lg p-0 ${
            theme === "dark"
              ? "bg-primary border border-color"
              : "bg-white border border-black/10"
          }`}
        >
          {menuItems[language].map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200 border-b ${
                  theme === "dark"
                    ? "border-color last:border-b-0"
                    : "border-black/10 last:border-b-0"
                } ${
                  isActive
                    ? theme === "dark"
                      ? "text-primary bg-secondary"
                      : "text-black bg-black/10"
                    : theme === "dark"
                    ? "text-secondary hover:text-primary hover:bg-secondary"
                    : "text-black/70 hover:text-black hover:bg-black/5"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
