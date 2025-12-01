import React, { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter,
  CheckCircle,
  AlertCircle,
  Star,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { personal, social } = portfolioData;

  const translations = {
    en: {
      section: "GET IN TOUCH",
      title: "Contact Me",
      tagline:
        "I'm always open to discussing new opportunities and interesting projects.",
      letsTalk: "Let's Talk",
      description:
        "Feel free to reach out for inquiries, collaborations, or just to say hello.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      follow: "Follow Me",
      name: "Name *",
      emailPlaceholder: "Your name",
      emailInput: "Email *",
      emailInputPlaceholder: "your@email.com",
      subject: "Subject",
      subjectPlaceholder: "What's this about?",
      message: "Message *",
      messagePlaceholder: "Tell me about your project or just say hi!",
      sending: "Sending...",
      sent: "Message Sent!",
      send: "Send Message",
      error: "Something went wrong. Please try again.",
    },
    fr: {
      section: "ENTRER EN CONTACT",
      title: "Contactez-moi",
      tagline:
        "Je suis toujours ouvert à discuter de nouvelles opportunités et projets intéressants.",
      letsTalk: "Parlons-en",
      description:
        "N'hésitez pas à me contacter pour des demandes, collaborations ou simplement pour dire bonjour.",
      email: "Email",
      phone: "Téléphone",
      location: "Localisation",
      follow: "Suivez-moi",
      name: "Nom *",
      emailPlaceholder: "Votre nom",
      emailInput: "Email *",
      emailInputPlaceholder: "votre@email.com",
      subject: "Sujet",
      subjectPlaceholder: "De quoi s'agit-il ?",
      message: "Message *",
      messagePlaceholder:
        "Parlez-moi de votre projet ou dites simplement bonjour !",
      sending: "Envoi...",
      sent: "Message envoyé !",
      send: "Envoyer le message",
      error: "Quelque chose s'est mal passé. Veuillez réessayer.",
    },
  };

  const t = translations[language];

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/mqabgzep", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }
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
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-primary py-16 sm:py-20"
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
        <div className="text-center mb-12 sm:mb-16">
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
          <div className="space-y-8">
            <div>
              <h3
                className={`text-2xl font-bold ${contentStyles.text} mb-4 sm:mb-6`}
              >
                {t.letsTalk}
              </h3>
              <p
                className={`${contentStyles.secondary} mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base`}
              >
                {t.description}
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6">
              <div
                className={`flex items-center gap-4 p-4 ${contentStyles.bg} ${contentStyles.border} rounded-lg`}
              >
                <div
                  className={`w-10 h-10 ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-200"
                  } rounded-full flex items-center justify-center`}
                >
                  <Mail className={`${contentStyles.text}`} size={18} />
                </div>
                <div>
                  <p
                    className={`${contentStyles.secondary} text-xs sm:text-sm`}
                  >
                    {t.email}
                  </p>
                  <a
                    href={`mailto:${personal.email}`}
                    className={`${contentStyles.text} hover:opacity-70 text-sm sm:text-base font-medium break-words transition-opacity`}
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
              <div
                className={`flex items-center gap-4 p-4 ${contentStyles.bg} ${contentStyles.border} rounded-lg`}
              >
                <div
                  className={`w-10 h-10 ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-200"
                  } rounded-full flex items-center justify-center`}
                >
                  <Phone className={`${contentStyles.text}`} size={18} />
                </div>
                <div>
                  <p
                    className={`${contentStyles.secondary} text-xs sm:text-sm`}
                  >
                    {t.phone}
                  </p>
                  <a
                    href={`tel:${personal.phone}`}
                    className={`${contentStyles.text} hover:opacity-70 text-sm sm:text-base font-medium transition-opacity`}
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>
              <div
                className={`flex items-center gap-4 p-4 ${contentStyles.bg} ${contentStyles.border} rounded-lg`}
              >
                <div
                  className={`w-10 h-10 ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-200"
                  } rounded-full flex items-center justify-center`}
                >
                  <MapPin className={`${contentStyles.text}`} size={18} />
                </div>
                <div>
                  <p
                    className={`${contentStyles.secondary} text-xs sm:text-sm`}
                  >
                    {t.location}
                  </p>
                  <p
                    className={`${contentStyles.text} text-sm sm:text-base font-medium`}
                  >
                    {personal.location}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4
                className={`text-base sm:text-lg font-semibold ${contentStyles.text} mb-4`}
              >
                {t.follow}
              </h4>
              <div className="flex space-x-4">
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-lg ${contentStyles.bg} ${contentStyles.border} ${contentStyles.hover} transition-colors`}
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
                  className={`p-3 rounded-lg ${contentStyles.bg} ${contentStyles.border} ${contentStyles.hover} transition-colors`}
                >
                  <Linkedin
                    className={`${contentStyles.text} hover:opacity-70`}
                    size={20}
                  />
                </a>
              </div>
            </div>
          </div>

          <div
            className={`${contentStyles.bg} ${contentStyles.border} rounded-xl p-6 sm:p-8`}
          >
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className={`block mb-2 text-sm font-medium ${contentStyles.secondary}`}
                  >
                    {t.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 text-sm sm:text-base ${
                      theme === "dark"
                        ? "bg-gray-700 text-white border-gray-600 focus:border-gray-500"
                        : "bg-gray-50 text-black border-gray-300 focus:border-black"
                    } rounded-lg focus:outline-none transition-colors`}
                    placeholder={t.emailPlaceholder}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className={`block mb-2 text-sm font-medium ${contentStyles.secondary}`}
                  >
                    {t.emailInput}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 text-sm sm:text-base ${
                      theme === "dark"
                        ? "bg-gray-700 text-white border-gray-600 focus:border-gray-500"
                        : "bg-gray-50 text-black border-gray-300 focus:border-black"
                    } rounded-lg focus:outline-none transition-colors`}
                    placeholder={t.emailInputPlaceholder}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className={`block mb-2 text-sm font-medium ${contentStyles.secondary}`}
                >
                  {t.subject}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 text-sm sm:text-base ${
                    theme === "dark"
                      ? "bg-gray-700 text-white border-gray-600 focus:border-gray-500"
                      : "bg-gray-50 text-black border-gray-300 focus:border-black"
                  } rounded-lg focus:outline-none transition-colors`}
                  placeholder={t.subjectPlaceholder}
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className={`block mb-2 text-sm font-medium ${contentStyles.secondary}`}
                >
                  {t.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className={`w-full px-4 py-3 text-sm sm:text-base ${
                    theme === "dark"
                      ? "bg-gray-700 text-white border-gray-600 focus:border-gray-500"
                      : "bg-gray-50 text-black border-gray-300 focus:border-black"
                  } rounded-lg focus:outline-none resize-none transition-colors`}
                  placeholder={t.messagePlaceholder}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-6 rounded-lg font-medium flex justify-center items-center gap-2 text-sm sm:text-base border-2 transition-all ${
                  isSubmitting
                    ? `border-${
                        theme === "dark" ? "gray-600" : "gray-300"
                      } bg-${theme === "dark" ? "gray-800" : "gray-50"} ${
                        theme === "dark" ? "text-gray-400" : "text-gray-600"
                      } cursor-not-allowed`
                    : submitStatus === "success"
                    ? "border-green-400 bg-green-500/10 text-green-300"
                    : `border-${theme === "dark" ? "white" : "black"} ${
                        contentStyles.text
                      } ${contentStyles.hover}`
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div
                      className={`animate-spin rounded-full h-5 w-5 border-2 ${
                        theme === "dark"
                          ? "border-gray-500/50 border-t-white"
                          : "border-gray-400/50 border-t-black"
                      }`}
                    ></div>
                    {t.sending}
                  </>
                ) : submitStatus === "success" ? (
                  <>
                    <CheckCircle size={18} className="text-green-300" />
                    {t.sent}
                  </>
                ) : (
                  <>
                    <Send size={18} className={`${contentStyles.text}`} />
                    {t.send}
                  </>
                )}
              </button>

              {submitStatus === "error" && (
                <div
                  className={`flex items-center gap-2 text-red-400 text-xs sm:text-sm mt-2 border border-red-400/20 ${
                    theme === "dark" ? "bg-red-500/10" : "bg-red-500/5"
                  } p-3 rounded-lg`}
                >
                  <AlertCircle size={14} />
                  {t.error}
                </div>
              )}
            </form>
          </div>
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

export default Contact;
