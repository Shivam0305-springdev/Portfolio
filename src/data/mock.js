import { doctorDeskUiImage, doctorDeskBotImage, doctorOpsImage } from './projectImages';

export const personalInfo = {
  name: "SHIVAM RAO",
  title: "Senior Java Backend / Applied AI Engineer",
  tagline: "Spring Boot · AWS EKS · Payments at 1,500 TPS · Spring AI, RAG & MCP Agents · Forward Deployed Ready",
  bio: `I build backend systems that move money and AI agents that do real work — ~5 years in production. At Infosys I work on Mastercard's global payments network — Spring Boot microservices on AWS EKS scaled from 800 to 1,500 TPS, a zero-downtime Oracle-to-PostgreSQL migration, and production AI agents (Spring AI, RAG, MCP) for CI/CD monitoring and root-cause analysis. Before that, Spring Boot and Flutter development at ITC Infotech. I also build Doctor Desk, a WhatsApp booking product for Indian clinics, and DoctorOps, an infrastructure workbench with a guarded LangChain copilot.`,
  email: "shivamrao.personal@gmail.com",
  location: "Pune, India · Open to relocation anywhere in India",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/Shivam0305-springdev",
    linkedin: "https://www.linkedin.com/in/shivamrao-java",
    medium: "https://medium.com/@m.shivamrao"
  }
};

export const skills = [
  { category: "Backend Development", items: ["Java", "Spring Boot", "Microservices", "REST APIs", "Spring Security / OAuth", "Spring Data JPA", "Apache Camel", "RabbitMQ"] },
  { category: "Applied AI / Agents", items: ["Spring AI", "LangChain", "LangGraph", "RAG", "MCP Servers", "pgvector", "AI Evals", "Guardrails"] },
  { category: "Cloud & Data", items: ["AWS EKS", "Docker", "Kubernetes", "PostgreSQL", "Oracle", "MongoDB", "CI/CD"] },
  { category: "Frontend & Mobile", items: ["React", "TypeScript", "JavaScript", "Flutter", "Tailwind CSS"] }
];

export const experience = [
  {
    id: 1,
    title: "Senior Associate Consultant",
    company: "Infosys · Mastercard Global Payments | Pune, India",
    period: "Jan 2025 – Present",
    description: "Secure real-time payment microservices on AWS EKS, plus production AI agents for engineering automation.",
    achievements: [
      "Scaled transaction processing from 800 to 1,500 TPS.",
      "Zero-downtime Oracle-to-PostgreSQL migration.",
      "Production AI agents with Spring AI, RAG and MCP for CI/CD monitoring, RCA and log analysis.",
      "Apache Camel decoupling of service-to-MQ interactions; RabbitMQ messaging.",
      "Reduced Jira technical backlog by 90% through automation."
    ]
  },
  {
    id: 2,
    title: "Spring Boot & Flutter Developer",
    company: "ITC Infotech | Kolkata, India",
    period: "Oct 2021 – Jan 2025",
    description: "Backend microservices and Flutter applications, modernising legacy systems into scalable APIs.",
    achievements: [
      "Migrated legacy Java Servlet systems to Spring Boot APIs.",
      "Designed REST APIs with JWT security and PostgreSQL.",
      "Built and maintained Flutter apps with push notifications.",
      "Jenkins/Docker CI/CD and automated reporting for stakeholders."
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "Doctor Desk — Clinic Portal & Landing UI",
    description: "Clinic-facing portal for Doctor Desk: login, appointment management, doctor schedule and slot windows (consult-minutes → derived capacity and expected time), unavailability, human-handoff inbox, patients and settings. React + TypeScript, preserving the product's warm teal design.",
    technologies: ["React", "TypeScript", "TanStack Router", "Tailwind CSS", "shadcn/Radix"],
    image: doctorDeskUiImage,
    githubUrl: "https://github.com/Shivam0305-springdev/DoctorDesk",
    liveUrl: "https://doctor-desk-pi.vercel.app/"
  },
  {
    id: 2,
    title: "Doctor Desk — WhatsApp Booking Bot",
    description: "Deterministic Spring Boot booking core for Indian clinics on the Meta WhatsApp Business Cloud API: interactive slot booking with fixed capacity rules, atomic seat locking, human handoff, and a separate Python + LangChain AI service in progress. AI for the conversation, fixed rules for the booking.",
    technologies: ["Java 21", "Spring Boot", "PostgreSQL", "WhatsApp Cloud API", "Python", "LangChain"],
    image: doctorDeskBotImage,
    githubUrl: "https://github.com/Shivam0305-springdev/Doctor-Desk",
    liveUrl: "https://doctor-desk-pi.vercel.app/"
  },
  {
    id: 3,
    title: "DoctorOps — Infrastructure Workbench",
    description: "One dashboard for backend/AWS operations: PostgreSQL, RabbitMQ, Jenkins, MongoDB, RDS and EKS connectors, read-only by default with prod write confirmation, plus a LangChain copilot (local Llama via Ollama or hosted models) with PII redaction, read-only tool allowlists, injection defence and a golden-set eval harness.",
    technologies: ["Java", "Spring Boot", "Python", "LangChain", "React", "AWS", "Docker"],
    image: doctorOpsImage,
    githubUrl: "https://github.com/Shivam0305-springdev/OpsLens",
    liveUrl: null
  }
];

export const blogPosts = [
  { id: 1, title: "Building Scalable Microservices with Spring Boot", excerpt: "Best practices for designing and implementing microservices with Spring Boot.", date: "2024-01-15", readTime: "8 min read" },
  { id: 2, title: "Integrating AI into Spring Boot Applications", excerpt: "Integrating Spring AI, RAG and MCP tools into enterprise Java systems.", date: "2024-02-22", readTime: "10 min read" },
  { id: 3, title: "Spring Security Best Practices", excerpt: "Modern security patterns with JWT and OAuth2 in Spring Boot.", date: "2024-03-10", readTime: "6 min read" }
];
