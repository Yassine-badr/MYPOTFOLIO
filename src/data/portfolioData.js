export const portfolioData = {
  personal: {
    name: "Yassine Badr",
    title: "Ingénieur Full Stack & IA | Développement, Déploiement et Innovation Cloud",
    location: "Casablanca, Maroc",
    email: "Yassinebadr1502@gmail.com",
    phone: "06 93 93 76 60",
    bio: {
      fr: "Ingénieur Full Stack avec une expertise en développement, déploiement et tests d’applications web et cloud. Diplômé en Traitement Intelligent des Systèmes, je conçois des solutions robustes, sécurisées et alignées sur les besoins métier. Passionné par l’innovation et la performance, j’intègre des services d’IA et des pratiques DevOps dans mes projets.",
      en: "Full Stack Engineer with expertise in developing, deploying, and testing web and cloud applications. Graduated in Intelligent Systems Processing, I design robust, secure solutions aligned with business needs. Passionate about innovation and performance, I integrate AI services and DevOps practices into my projects."
    }, profileImage: "/yassine.jpg",
    resume: "/Yassine_badr.pdf",
    yearsOfExperience: 5,
    projectsCompleted: 25,
    coffeeConsumed: 450
  },

  about: {
    description: {
      fr: `Ingénieur Full Stack spécialisé dans le développement d’applications web, cloud et IA. 
      Je maîtrise les environnements de conteneurisation (Docker), les déploiements sur AWS et VPS, 
      et la mise en place d’architectures performantes et sécurisées. 
      Je conçois et maintiens des systèmes complets alliant back-end, front-end et intelligence artificielle.`,
      
      en: `Full Stack Engineer specialized in web, cloud, and AI application development. 
      Skilled in containerization environments (Docker), AWS and VPS deployments, 
      and the design of high-performance, secure architectures. 
      I build and maintain complete systems combining back-end, front-end, and artificial intelligence.`,
    },
  
    experience: [
      {
        company: "Freelance",
        position: { fr: "Ingénieur Full Stack", en: "Full Stack Engineer" },
        duration: { fr: "Janvier 2025 – Présent | Casablanca, Maroc", en: "January 2025 – Present | Casablanca, Morocco" },
        description: {
          fr: `Développement d’applications web et cloud pour divers clients. 
          Intégration de solutions IA, gestion de bases de données PostgreSQL et déploiement sur AWS.`,
          en: `Development of web and cloud applications for various clients. 
          Integration of AI solutions, PostgreSQL database management, and AWS deployment.`,
        },
      },
      {
        company: "Michoc Sa",
        position: { fr: "Chef de projets Développement", en: "Development Project Manager" },
        duration: { fr: "Octobre 2023 – Janvier 2025 | Casablanca", en: "October 2023 – January 2025 | Casablanca" },
        description: {
          fr: `Pilotage du projet Assabil (Distribution System), coordination technique et fonctionnelle, 
          développement d’un système de tests RH et intégration d’un module RAG basé sur LangChain et Chroma.`,
          en: `Led the Assabil (Distribution System) project, managed technical and functional coordination, 
          developed an HR testing system and integrated a RAG module based on LangChain and Chroma.`,
        },
      },
      {
        company: "Insoft",
        position: { fr: "Ingénieur Full Stack", en: "Full Stack Engineer" },
        duration: { fr: "Septembre 2023 – Novembre 2023 | Casablanca", en: "September 2023 – November 2023 | Casablanca" },
        description: {
          fr: `Participation au développement d’applications de distribution 
          avec Angular et Spring Boot selon la méthode Agile Scrum.`,
          en: `Participated in developing distribution applications 
          using Angular and Spring Boot following Agile Scrum methodology.`,
        },
      },
      {
        company: "Innova Smart Health",
        position: { fr: "Stage de fin d’études M2 - Développeur Web", en: "M2 Internship - Web Developer" },
        duration: { fr: "Février 2023 – Juillet 2023 | Casablanca", en: "February 2023 – July 2023 | Casablanca" },
        description: {
          fr: `Création d’une application santé utilisant Angular, Flask et PostgreSQL, 
          intégration de Keycloak pour la sécurité et déploiement Dockerisé.`,
          en: `Developed a health web application using Angular, Flask, and PostgreSQL, 
          integrated Keycloak for security, and deployed with Docker.`,
        },
      },
      {
        company: "Faculté des Sciences Ben M’Sick",
        position: { fr: "Projet de fin d’études Licence", en: "Bachelor’s Final Project" },
        duration: { fr: "Février 2021 – Juin 2021 | Casablanca", en: "February 2021 – June 2021 | Casablanca" },
        description: {
          fr: `Développement d’un prototype blockchain appliqué à la santé 
          avec Java JEE, simulant la gestion sécurisée des dossiers patients.`,
          en: `Developed a blockchain-based health prototype using Java JEE, 
          simulating secure management of patient records.`,
        },
      },
    ],
  },
  

  skills: [
    // Front-End
    { name: "Angular", level: 90, category: "Frontend" },
    { name: "React / Next.js", level: 90, category: "Frontend" },
    { name: "Ionic", level: 85, category: "Frontend" },
    { name: "HTML / CSS / TailwindCSS", level: 95, category: "Frontend" },
    { name: "TypeScript / JavaScript", level: 90, category: "Frontend" },

    // Back-End
    { name: "Spring Boot (Java)", level: 90, category: "Backend" },
    { name: "Flask (Python)", level: 85, category: "Backend" },
    { name: "Express.js", level: 80, category: "Backend" },
    { name: "Prisma / SQLAlchemy", level: 80, category: "Backend" },

    // Database
    { name: "PostgreSQL", level: 90, category: "Database" },
    { name: "MySQL", level: 85, category: "Database" },
    { name: "MongoDB", level: 80, category: "Database" },
    { name: "Oracle / SQLServer", level: 75, category: "Database" },
    { name: "ChromaDB / Neo4J", level: 70, category: "Database" },

    // DevOps & Cloud
    { name: "Docker / Docker Compose", level: 85, category: "DevOps" },
    { name: "AWS (EC2, IAM, S3, CloudWatch, Route53)", level: 80, category: "DevOps" },
    { name: "VPS OVH", level: 85, category: "DevOps" },
    { name: "CI/CD (GitHub Actions)", level: 75, category: "DevOps" },

    // Intelligence Artificielle
    { name: "LangChain / OpenAI", level: 85, category: "AI" },
    { name: "RAG Systems / NLP / Vector Stores", level: 80, category: "AI" },

    // Outils & Méthodologies
    { name: "Git / GitHub / GitLab", level: 95, category: "Tools" },
    { name: "Postman / Swagger", level: 90, category: "Tools" },
    { name: "Scrum / Agile", level: 85, category: "Tools" },
    { name: "UML / IntelliJ / VS Code / Eclipse", level: 85, category: "Tools" }
  ],

  projects: [
    {
      id: 1,
      title: "FoodTracks – Audit & Suivi Logistique",
      description: "Plateforme de gestion et de suivi des FoodTracks avec géolocalisation, audits et notifications temps réel. Paiement intégré via Stripe.",
      image: "https://images.pexels.com/photos/1288483/pexels-photo-1288483.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Spring Boot", "PostgreSQL", "Angular", "Ionic", "Stripe"],
      featured: true
    },
    {
      id: 2,
      title: "BeecomeTalent – Évaluation RH et IA",
      description: "Application RH complète pour tests psychométriques, intégration IA (LangChain + OpenAI) pour l’analyse des résultats et génération de rapports.",
      image: "https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Flask", "Angular", "PostgreSQL", "LangChain", "GitHub Actions"],
      featured: true
    },
    {
      id: 3,
      title: "Test Management System",
      description: "Application complète de gestion des tests RH avec visualisation graphique et automatisation des résultats.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Angular", "Spring Boot", "PostgreSQL", "Docker"],
      featured: false
    },
    {
      id: 4,
      title: "RAG Text Enrichment System",
      description: "Système RAG basé sur LangChain et Chroma pour enrichir les modèles de texte avec des données vectorielles spécialisées.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Python", "Flask", "Angular", "PostgreSQL", "ChromaDB"],
      featured: false
    }
  ],

  social: {
    github: "https://github.com/Yassine-badr",
    linkedin: "https://www.linkedin.com/in/yassine-badr-741389224/",
    email: "yassinebadr1502@gmail.com"
  }
};
