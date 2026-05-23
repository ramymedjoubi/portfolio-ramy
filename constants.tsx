import { ContentData, Language } from './types';

export const CONTENT: Record<Language, ContentData> = {
    fr: {
    nav: {
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
    },
    hero: {
      greeting: "Salut, je suis Medjoubi Mohamed Ramy",
      role: "Développeur full stack & ingénieur DevOps",
      description:
        "Je combine le développement full stack et l’ingénierie DevOps pour créer des solutions digitales évolutives, sécurisées et performantes. Spécialiste des technologies web modernes, de l’automatisation et des workflows CI/CD.",
      ctaPrimary: "Me contacter",
      ctaSecondary: "Télécharger CV",
    },
    about: {
      title: "À propos de moi",
      text:
        "Passionné par la technologie et l’innovation digitale. Avec une expertise couvrant le développement full stack et l’ingénierie DevOps, je me concentre sur la création de solutions évolutives, efficaces et performantes qui ont un réel impact.",
    },
    skills: {
      title: "Compétences techniques",
      categories: {
        technical: "Développement Web",
        design: "Développement Mobile",
        marketing: "DevOps",
        languages: "Langues",
      },
    },
    projects: {
      title: "Quelques-uns de mes projets",
      items: [
        {
          title: "Site web Cristor",
          role: "Développeur Full Stack",
          description:
            "Le projet consiste à concevoir et développer une application web moderne et responsive qui présente les produits, l’identité de marque et les services de l’entreprise de manière structurée et intuitive.",
          tech: ["Next.js", "Strapi", "Tailwind CSS", "AI Integration"],
          link: "https://cristor.dz", 
          image: "img/cristor.png",
        },
        {
          title: "Proxima services Installer",
          role: "Développeur mobile",
          description:
            "L’application permet d’accéder en temps réel aux tâches assignées, de consulter les détails des commandes, de mettre à jour le statut des interventions et de confirmer la réalisation des installations ou réparations. Elle assure également le suivi des flux de travail entre les techniciens et le système central.",
          tech: ["Flutter", "Dart", "Firebase", "Rest API"],
          link: "https://play.google.com/store/apps/details?id=com.condor.proxima_services&pcampaignid=web_share", 
          image: "img/proxima.png",
        },
        {
          title: "E-Faciliti",
          role: "Développeur Full Stack",
          description:
            "Participation aux mises à jour continues, améliorations et évolutions des fonctionnalités sur les systèmes frontend et backend pour des plateformes bancaires et back-office. Responsabilité de l’intégration des changements API et UI, maintien de la stabilité et amélioration des performances globales.",
          tech: ["React", "Python", "MySQL", "Agile", "Rest API", "Tailwind CSS"],
          link: "https://e-faciliti.dz", 
          image: "img/efaciliti.png",
        },
        {
          title: "Condor Immo",
          role: "Développeur Full Stack",
          description:
            "Développement d’une plateforme interne utilisée par Condor pour gérer les projets immobiliers, incluant la création d’articles. Le système prend en charge tout le cycle de vie des projets, de la création à la gestion des unités, jusqu’au suivi des ventes et des clients.",
          tech: ["Dolibarr ERP", "PHP", "MySQL", "Reporting"],
          image: "img/condor-immo.jpeg",
        },
      ],
    },
    education: {
      title: "Éducation & Certifications",
      items: [
        {
          institution: "Master en informatique",
          degree: "Réseaux et Multimédia",
          period: "2020 - 2025",
          location:
            "Université Mohamed El Bachir El Ibrahimi, Bordj Bou Arreridj, Algérie",
          skills: [
            "Réseaux informatiques",
            "Bases du développement",
            "Systèmes multimédias",
            "Administration système",
          ],
        },
        {
          institution: "Licence en anglais technique",
          degree: "Anglais technique",
          period: "2023 - 2026",
          location:
            "Université de l’éducation continue, Bordj Bou Arreridj, Algérie",
          skills: [
            "Rédaction technique",
            "Communication technique",
            "Vocabulaire technique",
            "Grammaire et structure",
          ],
        },
        // {
        //   institution: "Google Learn",
        //   degree: "Fondamentaux du marketing digital",
        //   period: "Certification",
        //   location: "En ligne",
        //   skills: ["SEO", "SEM", "Analytics", "E-commerce"],
        // },
        // {
        //   institution: "DeepLearning.ai",
        //   degree: "Prompt Engineering for Developers",
        //   period: "Certification",
        //   location: "En ligne",
        // },
      ],
    },
    reviews: {
      title: "Ce que disent mes clients",
      items: [
        {
          id: 1,
          name: "Carlos Rodríguez",
          role: "PDG",
          company: "TechSolutions",
          text:
            "Martín a complètement transformé notre présence en ligne. Son approche du SEO technique et de l’UX a augmenté nos conversions de 40%.",
          services: ["SEO", "Développement Web", "UX"],
        },
        {
          id: 2,
          name: "Ana García",
          role: "Responsable marketing",
          company: "EcoStore",
          text:
            "Excellent professionnel. Il a parfaitement compris notre vision et l’a améliorée avec une stratégie de marketing digital impeccable.",
          services: ["Marketing", "SEM"],
        },
        {
          id: 3,
          name: "Javier López",
          role: "Fondateur",
          company: "StartUp Lab",
          text:
            "La capacité de Martín à combiner design et code est impressionnante. La nouvelle landing page est rapide, belle et efficace.",
          services: ["Développement Web", "UI Design"],
        },
        {
          id: 4,
          name: "Sofía Martínez",
          role: "Directeur des opérations",
          company: "Global Services",
          text:
            "Un partenaire stratégique clé. Il nous a aidés à optimiser nos processus internes avec un dashboard sur mesure.",
          services: ["Développement Web", "Data Analysis"],
        },
      ],
    },
    contact: {
      title: "Parlons-en",
      subtitle:
        "Vous avez un projet en tête ? Transformons vos idées en réalité digitale.",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "votre@email.com",
      messagePlaceholder: "Parlez-moi de votre projet...",
      submit: "Envoyer le message",
      sending: "Envoi...",
      success: "Message envoyé avec succès !",
      errors: {
        nameRequired: "Le nom est obligatoire",
        nameShort: "Le nom doit contenir au moins 2 caractères",
        emailRequired: "L’email est obligatoire",
        emailInvalid: "Veuillez entrer une adresse email valide",
        messageRequired: "Le message est obligatoire",
        messageShort: "Le message doit contenir au moins 10 caractères",
      },
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm Medjoubi Mohamed Ramy",
      role: "Full stack developer & DevOps engineer",
      description: "Merging full-stack development with DevOps engineering to build scalable, secure, and high-performance digital solutions. Specialist in modern web technologies, automation, and CI/CD workflows.",
      ctaPrimary: "Contact Me",
      ctaSecondary: "Download CV",
    },
    about: {
      title: "About Me",
      text: "Passionate about technology and digital innovation. With expertise spanning full-stack development and DevOps engineering, I focus on building scalable, efficient, and high-performing digital solutions that deliver real impact.",
    },
    skills: {
      title: "Tech Skills",
      categories: {
        technical: "Web Development",
        design: "Mobile Development",
        marketing: "DevOps",
        languages: "Languages",
      },
    },
    projects: {
      title: "Some of my projects",
      items: [
        {
          title: "Cristor website",
          role: "Full Stack Developer",
          description: "The project consists of designing and implementing a modern, responsive web application that presents the company’s products, brand identity, and services in a structured and user-friendly way.",
          tech: ["Next.js", "Strapi", "Tailwind CSS", "AI Integration"],
          link: "https://cristor.dz", 
          image: "img/cristor.png",
        },
        {
          title: "Proxima services Installer",
          role: "Mobile Developer",
          description: "The application provides real-time access to assigned tasks, allowing users to view order details, update job status, add service reports, and confirm completion of installations or repairs. It also ensures clear workflow tracking between field technicians and the central system.",
          tech: ["Flutter", "Dart", "Firebase", "Rest API"],
          link: "https://play.google.com/store/apps/details?id=com.condor.proxima_services&pcampaignid=web_share", 
          image: "img/proxima.png",
        },
        {
          title: "E-Faciliti",
          role: "Full Stack Developer",
          description: "Worked on continuous updates, improvements, and feature enhancements across both frontend and backend systems for banking and back-office platforms. Responsible for implementing requested changes in APIs and user interfaces, maintaining system stability, and improving overall performance. Also contributed to the development of dashboards and the addition of new features to support operational and administrative workflows.",
          tech: ["React", "Python", "MySQL", "Agile", "Rest API", "Tailwind CSS"],
          link: "https://e-faciliti.dz", 
          image: "img/efaciliti.png",
        },
        {
          title: "Condor Immo",
          role: "Full Stack Developer",
          description: "Developed an internal company platform used within Condor to manage real estate projects, including the creation of articles. The system supports the full lifecycle of projects, from creation and organization of units to sales management and client tracking. It also centralizes operational data to help teams efficiently manage construction projects and client relationships.",
          tech: ["Dolibarr ERP", "PHP", "MySQL", "Reporting"],
          image: "img/condor-immo.jpeg",
        }
      ]
    },
    education: {
      title: "Education & Certificaciones",
      items: [
        {
          institution: "Master in Computer sciences",
          degree: "Networks and Multimedia",
          period: "2020 - 2025",
          location: "University Mohamed El Bachir El Ibrahimi, Bordj Bou Arreridj, Algeria",
          skills: ["Computer networks", "Development basics", "Multimedia systems", "System administration"]
        },
        {
          institution: "Bachelor’s degree in Technical English",
          degree: "Technical English",
          period: "2023 - 2026",
          location: "University of continues education, Bordj Bou Arreridj, Algeria",
          skills: ["Technical writing", "Technical communication", "Technical vocabulary", "Grammar and structure"]
        },
        // {
        //   institution: "Google Learn",
        //   degree: "Digital Marketing Fundamentals",
        //   period: "Certification",
        //   location: "Online",
        //   skills: ["SEO", "SEM", "Analytics", "E-commerce"]
        // },
        // {
        //   institution: "DeepLearning.ai",
        //   degree: "Prompt Engineering for Developers",
        //   period: "Certification",
        //   location: "Online"
        // }
      ]
    },
    reviews: {
      title: "What my clients say",
      items: [
        {
          id: 1,
          name: "Carlos Rodríguez",
          role: "CEO",
          company: "TechSolutions",
          text: "Martín completely transformed our online presence. His focus on technical SEO and UX resulted in a 40% increase in conversions.",
          services: ["SEO", "Web Development", "UX"]
        },
        {
          id: 2,
          name: "Ana García",
          role: "Marketing Manager",
          company: "EcoStore",
          text: "Excellent professional. He perfectly understood our vision and enhanced it with a flawless digital marketing strategy.",
          services: ["Marketing", "SEM"]
        },
        {
          id: 3,
          name: "Javier López",
          role: "Founder",
          company: "StartUp Lab",
          text: "Martín's ability to merge design and code is impressive. The new landing page is fast, beautiful, and efficient.",
          services: ["Web Development", "UI Design"]
        },
        {
          id: 4,
          name: "Sofía Martínez",
          role: "COO",
          company: "Global Services",
          text: "A key strategic partner. He helped us optimize our internal processes with a custom dashboard.",
          services: ["Web Development", "Data Analysis"]
        }
      ]
    },
    contact: {
      title: "Let's Talk",
      subtitle: "Have a project in mind? Let's turn your ideas into digital reality.",
      namePlaceholder: "Your Name",
      emailPlaceholder: "you@email.com",
      messagePlaceholder: "Tell me about your project...",
      submit: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      errors: {
        nameRequired: "Name is required",
        nameShort: "Name must be at least 2 characters",
        emailRequired: "Email is required",
        emailInvalid: "Please enter a valid email address",
        messageRequired: "Message is required",
        messageShort: "Message must be at least 10 characters",
      }
    },
  },
};

export const CONTACT_INFO = {
  email: "ramy.medjoubi@gmail.com",
  phone: "(+213) 542-14-48-13",
  location: "Bordj Bou Arreridj, Algeria",
};