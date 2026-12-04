"use client";

import type React from "react";

import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ToastContainer } from "@/components/toast-container";
import { useToast } from "@/hooks/use-toast";
import { validateForm } from "@/utils/validation";
import {
  SiNodedotjs,
  SiExpress,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiTailwindcss,
  SiReact,
  SiJavascript,
  SiMysql,
  SiMongodb,
  SiGit,
  SiJenkins,
  SiLinux,
  SiPython,
  SiNextdotjs,
  SiLeetcode,
  SiTypescript,
  SiRedis,
  SiPrisma,
  SiPostgresql,
  SiZod,
  SiVitest,
  SiPuppeteer,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import {
  FaDatabase,
  FaCode,
  FaProjectDiagram,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaAws,
} from "react-icons/fa";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Menu,
  X,
  ChevronDown,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  Code,
  Palette,
  Smartphone,
  Server,
  Zap,
  Users,
  Target,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  Send,
  Loader2,
  Briefcase,
  Instagram,
  Database,
  Cloud,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { GithubRepo } from "@/lib/github";
import { Reveal } from "@/components/v2/reveal";
import { CountUp } from "@/components/v2/count-up";
import { TypingRoles } from "@/components/v2/typing-roles";
import {
  FeaturedProjectCard,
  type FeaturedProject,
  type ProjectCategory,
} from "@/components/v2/featured-project-card";
import { GithubRepos } from "@/components/v2/github-repos";
import { AmbientBackground } from "@/components/v2/ambient-background";
import { HeroPortrait } from "@/components/v2/hero-portrait";

const HERO_ROLES = [
  "Full-Stack Developer",
  "Node.js & TypeScript Engineer",
  "Payments & Integrations Builder",
  "React / Next.js Developer",
];

const HERO_STATS = [
  { value: 4, suffix: "", label: "Campaign channels automated: SMS, RCS, Email & WhatsApp" },
  { value: 10, suffix: "+", label: "Third-party integrations shipped" },
  { value: 80, suffix: "%", label: "Manual KYC work automated" },
  { value: 20, suffix: "+", label: "Public repos on GitHub" },
];

const PROJECT_FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "Backend",
  "Frontend",
];

type CertificateDetails = {
  gpa?: string;
  honors?: string;
  relevantCourses?: string[];
  projects?: string[];
  achievements?: string[];
};

export function PortfolioV2({ repos }: { repos: GithubRepo[] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [projectFilter, setProjectFilter] =
    useState<(typeof PROJECT_FILTERS)[number]>("All");

  const [flippedCards, setFlippedCards] = useState<{ [key: number]: boolean }>(
    {}
  );
  const [expandedExperience, setExpandedExperience] = useState<{
    [key: number]: boolean;
  }>({});
  const [expandedProjects, setExpandedProjects] = useState<{
    [key: string]: boolean;
  }>({});

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({
    name: [] as string[],
    email: [] as string[],
    message: [] as string[],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const projects: FeaturedProject[] = [
    {
      title: "Task Board",
      tagline: "Secure personal task manager",
      category: "Full-Stack",
      description:
        "Full-stack task manager on the Next.js App Router where every user sees and updates only their own tasks.",
      highlights: [
        "JWT auth in HTTP-only cookies with route protection",
        "Zod-validated route handlers and bcrypt password hashing",
        "Todo → In Progress → Done status workflow",
      ],
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "JWT", "Zod", "shadcn/ui"],
      liveUrl: "https://task-board-three-murex.vercel.app",
      githubUrl: "https://github.com/ankujpandey/task-board",
    },
    {
      title: "Mini Support Desk",
      tagline: "Ticketing system with layered API",
      category: "Full-Stack",
      description:
        "Support-ticket app with comments, built on a routes → controller → service → repository backend and a React Query frontend.",
      highlights: [
        "Filter, search, sort and paginate tickets",
        "Soft delete and paginated comment history",
        "Swagger/OpenAPI docs and Zod validation",
      ],
      technologies: ["Next.js", "React Query", "Node.js", "Express", "Prisma", "PostgreSQL", "Swagger"],
      liveUrl: "https://mini-support-desk-ssdp.vercel.app/",
      githubUrl: "https://github.com/ankujpandey/mini_support_desk",
    },
    {
      title: "KredLink",
      tagline: "Multi-tenant lending API",
      category: "Backend",
      description:
        "Multi-tenant backend for lending partners, managing borrowers, lending programs and loan applications with strict tenant isolation.",
      highlights: [
        "Tenant isolation at the ORM layer (Prisma extension + AsyncLocalStorage)",
        "PAN / phone / Aadhaar validation; only last 4 Aadhaar digits stored",
        "Application state machine: Draft → Submitted → Approved / Rejected",
      ],
      technologies: ["Node.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Zod", "Docker"],
      githubUrl: "https://github.com/ankujpandey/kredLink_backend",
    },
    {
      title: "Amrutam",
      tagline: "Doctor consultation booking platform",
      category: "Full-Stack",
      description:
        "Consultation booking platform with doctor discovery, booking and rescheduling, plus doctor and admin dashboards.",
      highlights: [
        "Role-based flows for patients, doctors and admins",
        "JWT auth, Joi validation and Redis-backed caching",
        "Swagger-documented REST API",
      ],
      technologies: ["Next.js", "TypeScript", "MUI", "Node.js", "Express", "MongoDB", "Redis"],
      liveUrl: "https://amrutam-frontend-inky.vercel.app",
      githubUrl: "https://github.com/ankujpandey/amrutam_frontend",
    },
    {
      title: "Whisper Wave",
      tagline: "Anonymous messaging with AI suggestions",
      category: "Full-Stack",
      description:
        "A fun web app for receiving anonymous whispers with a simple, secure interface and message suggestions powered by Gemini.",
      highlights: [
        "OAuth sign-in and Zod-validated forms",
        "Gemini-powered message suggestions",
      ],
      images: [
        "/pic1_whisper_wave.jpeg",
        "/pic2_whisper_wave.jpeg",
        "/pic3_whisper_wave.jpeg",
        "/pic4_whisper_wave.jpeg",
      ],
      technologies: ["Next.js", "TypeScript", "MongoDB", "shadcn/ui", "Zod", "OAuth", "Gemini API"],
      liveUrl: "https://whisper-wave-pied.vercel.app",
      githubUrl: "https://github.com/ankujpandey/whisper-wave",
    },
    {
      title: "Projexure",
      tagline: "Collaborative project management",
      category: "Full-Stack",
      description:
        "Collaborative task management application with real-time updates, drag-and-drop boards and team collaboration features.",
      highlights: [
        "Drag-and-drop Kanban boards",
        "Redux Toolkit state with a Prisma + PostgreSQL API",
      ],
      images: [
        "/pic1_projexure.png",
        "/pic2_projexure.png",
        "/pic3_projexure.png",
        "/pic4_projexure.png",
        "/pic5_projexure.png",
        "/pic6_projexure.png",
      ],
      technologies: ["Next.js", "Node.js", "Express", "PostgreSQL", "Prisma", "Redux Toolkit", "Tailwind CSS"],
      githubUrl: "https://github.com/ankujpandey/Projexure",
    },
    {
      title: "Milking Tracker",
      tagline: "Session tracker with music",
      category: "Full-Stack",
      description:
        "Tracks milking sessions with a built-in music player, backed by a secured Express + MongoDB API.",
      highlights: [
        "Session timer and history",
        "express-validator and Helmet on the API",
      ],
      technologies: ["Next.js", "Node.js", "Express", "MongoDB", "Mongoose"],
      liveUrl: "https://milking-tracker-with-music-kohl.vercel.app",
      githubUrl: "https://github.com/ankujpandey/Milking-Tracker-with-Music",
    },
    {
      title: "E-mart",
      tagline: "E-commerce storefront",
      category: "Frontend",
      description:
        "E-commerce platform for buying and selling products with a user-friendly interface and secure payment options.",
      highlights: ["Context API cart state", "Responsive MUI + Bootstrap UI"],
      images: [
        "/pic1_e_mart.jpeg",
        "/pic2_e_mart.jpeg",
        "/pic3_e_mart.jpeg",
        "/pic4_e_mart.jpeg",
      ],
      technologies: ["React.js", "Context API", "Bootstrap", "MUI", "Netlify"],
      liveUrl: "https://ankuj-e-mart.netlify.app/",
      githubUrl: "https://github.com/ankujpandey/e-mart",
    },
  ];

  // Stable colour slot for each project that has no screenshots.
  const bannerSlots = projects.filter(p => !p.images?.length).map(p => p.title);

  const visibleProjects =
    projectFilter === "All"
      ? projects
      : projects.filter(p => p.category === projectFilter);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "skills",
        "offerings",
        "projects",
        "qualifications",
        "experience",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  // Form handlers
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Clear errors for this field when user starts typing
    if (formErrors[field as keyof typeof formErrors].length > 0) {
      setFormErrors(prev => ({ ...prev, [field]: [] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateForm(
      formData.name,
      formData.email,
      formData.message
    );

    if (!validation.isValid) {
      setFormErrors(validation.errors);
      toast.error(
        "😅 Oops! Something's not right.",
        "Could you check the form and try again?"
      );
      return;
    }

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success(
          "📩 Message sent!",
          "I'll get back to you soon. Thanks for reaching out!"
        );
        setFormData({ name: "", email: "", message: "" });
        setFormErrors({ name: [], email: [], message: [] });
      } else {
        toast.error(
          "😬 Couldn't send your message.",
          "The server took a nap! Please try again in a bit."
        );
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      toast.error(
        "🚨 Uh-oh! Something went wrong.",
        "Try again or send me a direct email."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleCardFlip = (index: number) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleExperience = (index: number) => {
    setExpandedExperience(prev => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleProject = (experienceIndex: number, projectIndex: number) => {
    const key = `${experienceIndex}-${projectIndex}`;
    setExpandedProjects(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const skillGroups = [
    {
      title: "Frontend",
      icon: Palette,
      cardSpan: "md:col-span-5",
      tileBasis: "basis-[calc((100%-1rem)/3)] sm:basis-[calc((100%-2.25rem)/4)]",
      skills: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
        { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
        { name: "CSS3", icon: SiCss3, color: "#1572B6" },
        { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
      ],
    },
    {
      title: "Backend",
      icon: Server,
      cardSpan: "md:col-span-5",
      tileBasis: "basis-[calc((100%-1rem)/3)] sm:basis-[calc((100%-2.25rem)/4)]",
      skills: [
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        { name: "Express.js", icon: SiExpress, color: "#000000" },
        { name: "Zod", icon: SiZod, color: "#3E67B1" },
        { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
        { name: "REST APIs", icon: FaCode, color: "#F97316" },
        { name: "Microservices", icon: FaProjectDiagram, color: "#8B5CF6" },
        { name: "Java", icon: DiJava, color: "#007396" },
        { name: "Python", icon: SiPython, color: "#3776AB" },
      ],
    },
    {
      title: "Databases",
      icon: Database,
      cardSpan: "md:col-span-4",
      tileBasis: "basis-[calc((100%-0.5rem)/2)] sm:basis-[calc((100%-0.75rem)/2)]",
      skills: [
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "Redis", icon: SiRedis, color: "#DC382D" },
      ],
    },
    {
      title: "Cloud, Testing & Tools",
      icon: Cloud,
      cardSpan: "md:col-span-6",
      tileBasis: "basis-[calc((100%-1rem)/3)] sm:basis-[calc((100%-1.5rem)/3)]",
      skills: [
        { name: "AWS", icon: FaAws, color: "#FF9900" },
        { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
        { name: "Puppeteer", icon: SiPuppeteer, color: "#40B5A4" },
        { name: "Git", icon: SiGit, color: "#F05032" },
        { name: "Jenkins", icon: SiJenkins, color: "#D33833" },
        { name: "Linux", icon: SiLinux, color: "#FCC624" },
      ],
    },
  ];

  // const skills = [
  //   {
  //     name: "Node.js",
  //     icon: SiNodedotjs,
  //     description:
  //       "Event‑driven JavaScript runtime built on Chrome’s V8 engine",
  //     color: "#339933",
  //   },
  //   {
  //     name: "Express.js",
  //     icon: SiExpress,
  //     description: "Minimal and flexible Node.js web application framework",
  //     color: "#000000",
  //   },
  //   {
  //     name: "HTML5",
  //     icon: SiHtml5,
  //     description: "The standard markup language for creating web pages",
  //     color: "#E34F26",
  //   },
  //   {
  //     name: "CSS3",
  //     icon: SiCss3,
  //     description: "Styling language used to design web pages",
  //     color: "#1572B6",
  //   },
  //   {
  //     name: "Bootstrap",
  //     icon: SiBootstrap,
  //     description: "Responsive, mobile‑first front‑end component library",
  //     color: "#7952B3",
  //   },
  //   {
  //     name: "Tailwind CSS",
  //     icon: SiTailwindcss,
  //     description: "Utility‑first CSS framework for rapid UI development",
  //     color: "#06B6D4",
  //   },
  //   {
  //     name: "ReactJS",
  //     icon: SiReact,
  //     description: "Library for building composable and reactive UIs",
  //     color: "#61DAFB",
  //   },
  //   {
  //     name: "Java",
  //     icon: DiJava,
  //     description: "Statically typed, class‑based programming language",
  //     color: "#007396",
  //   },
  //   {
  //     name: "JavaScript",
  //     icon: SiJavascript,
  //     description: "High‑level, dynamic scripting language of the Web",
  //     color: "#F7DF1E",
  //   },
  //   {
  //     name: "MySQL",
  //     icon: SiMysql,
  //     description: "Open‑source relational database management system",
  //     color: "#4479A1",
  //   },
  //   {
  //     name: "MongoDB",
  //     icon: SiMongodb,
  //     description: "Document‑oriented NoSQL database",
  //     color: "#47A248",
  //   },
  //   {
  //     name: "Git",
  //     icon: SiGit,
  //     description: "Distributed version‑control system for tracking code",
  //     color: "#F05032",
  //   },
  //   {
  //     name: "Jenkins",
  //     icon: SiJenkins,
  //     description: "Automation server for continuous integration/delivery",
  //     color: "#D33833",
  //   },
  //   {
  //     name: "Linux",
  //     icon: SiLinux,
  //     description: "Open‑source UNIX‑like operating system kernel",
  //     color: "#FCC624",
  //   },
  //   {
  //     name: "NoSQL",
  //     icon: FaDatabase,
  //     description: "Non‑relational database design for flexible schemas",
  //     color: "#4A90E2",
  //   },
  //   {
  //     name: "Microservices",
  //     icon: FaProjectDiagram,
  //     description: "Architectural style for building modular services",
  //     color: "#8B5CF6",
  //   },
  //   {
  //     name: "VS Code",
  //     icon: FaCode,
  //     description: "Lightweight but powerful source code editor",
  //     color: "#007ACC",
  //   },
  //   {
  //     name: "OOPs",
  //     icon: FaProjectDiagram,
  //     description: "Object‑oriented programming principles",
  //     color: "#FFB547",
  //   },
  //   {
  //     name: "Python",
  //     icon: SiPython,
  //     description: "High‑level programming language for backend & AI",
  //     color: "#3776AB",
  //   },
  //   {
  //     name: "Next.js",
  //     icon: SiNextdotjs,
  //     description: "React framework for hybrid static & server rendering",
  //     color: "#000000",
  //   },
  // ];

  const offerings = [
    {
      icon: Server,
      title: "Backend Development",
      description:
        "I design robust, scalable backend systems using Node.js and Express.js, focusing on modularity, performance, and maintainability.",
      features: [
        "Custom REST APIs",
        // "Loan & EMI Engines",
        "Microservices Architecture",
        "Secure Data Handling & Verification",
      ],
    },
    {
      icon: Zap,
      title: "System Integration & Automation",
      description:
        "I streamline business workflows with third-party API integrations to enhance efficiency and reliability.",
      features: [
        "API orchestration & versioning",
        "Webhook & event-driven pipelines",
        "Scheduled jobs",
        "Error handling & alerting",
      ],
    },
    {
      icon: Code,
      title: "Modern Frontend Engineering",
      description:
        "I build clean, responsive, and accessible interfaces with React, Next.js, and Tailwind CSS for high-performance dashboards and apps.",
      features: [
        "React & Next.js",
        "Responsive Design",
        "Performance Optimization",
        "Modern UI/UX",
      ],
    },
    // {
    //   icon: Smartphone,
    //   title: "Product Development",
    //   description:
    //     "I turn ideas into functional full-stack products, from rapid MVPs to complex applications, with a focus on usability and scalability.",
    //   features: [
    //     "End-to-End App Design",
    //     "Whisper Wave & Projexure",
    //     "Full-Stack Architecture",
    //     "Rapid Prototyping & Deployment",
    //   ],
    // },
    // {
    //   icon: Users,
    //   title: "Tech Consulting",
    //   description:
    //     "I guide early-stage teams in setting up clean codebases, secure backend logic, and scalable project architecture.",
    //   features: [
    //     "Code Structure & Patterns",
    //     "API & Auth Strategy",
    //     "Documentation & Handoff",
    //     "Best Practices Implementation",
    //   ],
    // },
  ];

  const qualifications = [
    {
      type: "Education",
      title: "B.Sc. Programme in (Computer Science)",
      institution: "St. Stephen’s College, University of Delhi",
      period: "2016 - 2019",
      location: "Delhi, India",
      description: "Studied Physics, Mathematics, and Computer Science.",
      icon: BookOpen,
      certificateImages: [], // No certificate images for education
      certificateDetails: {
        relevantCourses: [
          "Data Structures & Algorithms",
          "Software Engineering Principles",
          "Database Management Systems",
          "Modern Web Development",
        ],
        projects: [
          "Developed a collaborative task management system (Group Project)",
          "Built a basic e-commerce prototype (Final Year Project)",
        ],
      } as CertificateDetails,
    },
    {
      type: "Education",
      title: "Master of Computer Applications (MCA)",
      institution: "Dept. of Comp. Sci., University of Delhi",
      period: "2020 - 2022",
      location: "Delhi, India",
      description: "Specialized in Software Engineering and Web Technologies.",
      icon: BookOpen,
      certificateImages: [], // No certificate images for education
      certificateDetails: {
        relevantCourses: [
          "Data Structures & Algorithms",
          "Software Engineering Principles",
          "Database Management Systems",
          "Modern Web Development",
        ],
        projects: [
          "Developed a collaborative task management system (Group Project)",
          "Built a basic e-commerce prototype (Final Year Project)",
        ],
      } as CertificateDetails,
    },
    {
      type: "Internship",
      title: "Software Development Intern",
      institution: "Faircent",
      period: "Jan 2023 - Jul 2023",
      location: "Gurgaon, India",
      description: "Contributed to frontend and backend development projects.",
      icon: Briefcase,
      certificateImages: [
        "/intern_certificate.jpg?height=400&width=600&text=Internship+Certificate",
      ],
    },
    {
      type: "Certificate",
      title: "UGC NET (Assistant Professor & Ph.D.)",
      institution: "National Testing Agency (NTA)",
      period: "June 2024",
      location: "India",
      description:
        "Qualified UGC NET (Assistant Professor and Ph.D. admission eligibility) in Comp. Sci. and Applications.",
      icon: Award,
      certificateImages: [
        "/ugc_net_certificate.png?height=400&width=600&text=UGC+NET+Certificate",
      ],
    },
  ];

  const experience = [
    {
      title: "Full-Stack Developer",
      company: "Exude Vincom Private Limited (Credme.in)",
      period: "Jul 2026 - Present",
      description:
        "Built and shipped Campflo, the SMS, Email and WhatsApp campaign module of Lendix, a multi-tenant SaaS lending platform, across v1 (Campex) and the rebuilt v2.",
      shortDescription:
        "Multi-channel campaign platform (SMS, Email, WhatsApp) for a multi-tenant SaaS product.",
      fullDescription:
        "At Credme, I build Campflo, the campaign module of Lendix, a multi-tenant SaaS lending platform. I shipped SMS, Email and WhatsApp campaigns to production across both versions: v1 (Campex) and the rebuilt v2, now live. I architected a template editor shared by all three channels, built test sends on a shared gateway layer with audit logging and a Redis-backed rate limiter, and keep 2,200+ automated tests running with a zero-regression workflow.",
      techStack: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "MySQL",
        "Redis",
        "Zod",
        "Vitest",
        "Puppeteer",
        "BullMQ",
        "AWS Elastic Beanstalk",
        "AWS SQS",
        "AWS",
      ],
      detailedProjects: [
        {
          title: "Campflo Multi-Channel Campaign Platform",
          period: "Jul 2026 - Present",
          description:
            "Delivered SMS, Email and WhatsApp campaigns for Lendix across v1 (Campex) and the rebuilt v2 on TypeScript, React/Next.js, Node.js, MySQL and Redis.",
          outcome:
            "Both versions shipped to production; v2 is now live for the platform's tenants.",
          techStack: ["TypeScript", "Next.js", "Node.js", "MySQL", "Redis"],
        },
        {
          title: "Shared Template Editor",
          period: "Jul 2026 - Present",
          description:
            "Architected one reusable template editor for all three channels, with named variable chips, cursor-aware insertion and per-variable mapping.",
          outcome:
            "Replaced three separate implementations while keeping saved content TRAI DLT-compliant.",
          techStack: ["React", "TypeScript", "Next.js"],
        },
        {
          title: "Test Sends & Rate Limiting",
          period: "Jul 2026 - Present",
          description:
            "Built test sends for unsaved templates on a shared gateway layer, with audit logging and a Redis-backed rate limiter.",
          outcome:
            "The limiter falls back to in-memory limiting when Redis is unavailable, so test sends keep working.",
          techStack: ["Node.js", "Redis", "Express.js"],
        },
        {
          title: "Quality & Production Support",
          period: "Jul 2026 - Present",
          description:
            "Traced and fixed production issues end to end, such as personalised values missing from test messages and misaligned variable mappings.",
          outcome:
            "Every fix shipped with regression tests; maintains 800+ frontend and 1,400+ backend Vitest tests, with Puppeteer checks for complex editor behaviour.",
          techStack: ["Vitest", "React Testing Library", "Puppeteer"],
        },
      ],
    },
    {
      title: "Full-Stack Developer (Freelance)",
      company: "SpatialChat",
      period: "May 2026 - Jun 2026",
      description:
        "Built real-time features for SpatialChat's virtual events platform, from breakout-room overflow handling to presenter tools.",
      shortDescription:
        "Real-time features for a virtual events platform with 500+ attendee spaces.",
      fullDescription:
        "As a freelancer at SpatialChat, I built features for large virtual events: bulk movement of 500+ attendees across breakout rooms with capacity limits, a role-based setting for who sees attendee counts, and presenter-only stage timer controls that broadcast a live countdown to the whole space.",
      techStack: ["TypeScript", "Vue.js", "Node.js", "gRPC", "WebSockets", "Real-time Systems"],
      detailedProjects: [
        {
          title: "Breakout Room Overflow",
          period: "May 2026 - Jun 2026",
          description:
            "Engineered waterfall overflow logic for moving users in bulk across breakout rooms, with configurable soft and hard capacity limits.",
          outcome:
            "Supports 500+ attendees, with admin overflow confirmation and partial-move reporting.",
          techStack: ["TypeScript", "Vue.js", "Node.js"],
        },
        {
          title: "Attendee Count Visibility",
          period: "May 2026 - Jun 2026",
          description:
            "Built a role-based setting that hides participant counts from guests.",
          outcome:
            "Admins and presenters still see the counts, while guests don't.",
          techStack: ["TypeScript", "Vue.js"],
        },
        {
          title: "Stage Timer Controls",
          period: "May 2026 - Jun 2026",
          description:
            "Developed presenter-only stage timer controls with overtime flashing.",
          outcome:
            "A broadcast integration pushes a live 1-minute countdown to the entire space.",
          techStack: ["TypeScript", "Vue.js", "Real-time Systems"],
        },
      ],
    },
    {
      title: "Full-Stack Software Developer",
      company: "Fairassets Technologies India Pvt Ltd",
      period: "Jul 2023 - Apr 2026",
      description:
        "Built lending systems for Faircent: credit rule engines, CKYC automation, the core loan processing engine and payment integrations.",
      shortDescription:
        "Full-stack development for loan workflows, credit decisioning, KYC automation and payments.",
      fullDescription:
        "At Fairassets (Faircent), I built backend systems and user interfaces for lending products. I designed credit rule engines on Experian and CRIF data that increased successful verifications by 50%, automated CKYC with PAN, GST, ITR and EPFO verification to cut manual effort by about 80%, and rebuilt the core loan processing engine for EMI deductions, SOA and passbook. I also integrated Muthoot EDI loans, launched Augmont digital gold and Cashfree bill payments, built the e-mandate offer generator, and contributed to 'Fairkeys', a real estate sub-product.",
      techStack: [
        "Node.js",
        "Express.js",
        "React",
        "MongoDB",
        "MySQL",
        "AWS",
        "Cashfree API",
        "Karza API",
        "IDCentral",
        "Tailwind CSS",
        "Next.js",
      ],
      detailedProjects: [
        {
          title: "EMI Deduction & Statement System",
          period: "Jul 2023 - Oct 2023",
          description:
            "Rebuilt the core loan processing engine for EMI deductions, statement of account (SOA) and passbook, and applied bureau-based risk policies.",
          outcome:
            "Improved accuracy, reduced failures and enabled dynamic ranking of users.",
          techStack: ["Node.js", "MySQL", "AWS", "React", "Cron Jobs"],
        },
        {
          title: "Credit Verification Rule Engine",
          period: "Sep 2023 - Dec 2023",
          description:
            "Created a custom rule engine using Experian and CRIF data for assessing user eligibility and fraud checks.",
          outcome:
            "Increased successful verifications by 50% and reduced fraudulent entries.",
          techStack: ["Node.js", "MongoDB", "Karza API", "Experian API"],
        },
        {
          title: "CKYC Automation (PAN, GST, ITR, EPFO)",
          period: "Nov 2023 - Jan 2024",
          description:
            "Automated the CKYC workflow with multi-API verification of PAN, GST, ITR and EPFO to assess borrowers' compliance and financial stability.",
          outcome:
            "Cut manual verification effort by about 80% while staying compliant.",
          techStack: ["IDCentral API", "Karza API", "Node.js", "AWS"],
        },
        {
          title: "Fairkeys Real Estate Platform",
          period: "Feb 2024 - Apr 2026",
          description:
            "Worked on user registration, email notifications, and risk assessment logic for real estate tenants.",
          outcome:
            "Improved property onboarding experience and automated validation workflows.",
          techStack: ["React", "Node.js", "MongoDB", "AWS SES", "Next.js"],
        },
        {
          title: "Offer Generator with e-Mandate",
          period: "Mar 2024 - May 2024",
          description:
            "Built an automated loan offer generator that calculates amount, interest, tenure and processing fees, with e-mandate and Cashfree integration.",
          outcome:
            "Automated the end-to-end loan offer pipeline and streamlined EMI collections.",
          techStack: ["Node.js", "Express", "MongoDB", "Cashfree API"],
        },
        {
          title: "Muthoot EDI Loan Integration",
          period: "Jul 2023 - Apr 2026",
          description:
            "Integrated Muthoot EDI daily-repayment loans into Faircent Pro, with onboarding and real-time monitoring.",
          outcome:
            "Disbursement and repayment run automatically.",
          techStack: ["Node.js", "MySQL", "REST APIs"],
        },
        {
          title: "Digital Gold & Bill Payments",
          period: "Jul 2023 - Apr 2026",
          description:
            "Launched Augmont digital gold buy/sell with real-time pricing, and Cashfree utility bill payments in the Freedm app.",
          outcome:
            "Opened new revenue streams for the product.",
          techStack: ["Node.js", "Next.js", "Augmont API", "Cashfree API"],
        },
      ],
    },
    {
      title: "Software Developer Intern",
      company: "Fairassets Technologies India Pvt Ltd",
      period: "Jan 2023 - Jul 2023",
      description:
        "Built borrower platform features from scratch, including onboarding, dashboards, EMI calculators, and admin management tools.",
      shortDescription:
        "End-to-end development of borrower web app and admin dashboard for loan management.",
      fullDescription:
        "During my internship, I led the frontend and backend development for borrower onboarding and dashboard modules. I integrated Aadhaar and biometric verification, built EMI calculator functionality, and enabled admins to manage loans and generate PDF reports. I also built wallet tracking, profile management, and agent control tools.",
      techStack: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "ID Analyzer API",
        "PDFKit",
      ],
      detailedProjects: [
        {
          title: "Borrower Web Platform",
          period: "Jan 2023 - Apr 2023",
          description:
            "Developed borrower onboarding flows, authentication, and EMI calculators with biometric verification integration.",
          outcome:
            "Enabled secure user registration and enhanced eligibility checks.",
          techStack: ["React", "Tailwind", "ID Analyzer", "Node.js"],
        },
        {
          title: "Admin Dashboard for Loan Operations",
          period: "Apr 2023 - Jul 2023",
          description:
            "Built tools for loan monitoring, agent management, and PDF generation of borrower profiles.",
          outcome:
            "Reduced operational friction for internal teams and improved transparency of borrower data.",
          techStack: ["React", "Node.js", "MongoDB", "PDFKit"],
        },
      ],
    },
  ];

  const socialLinks = [
    {
      Icon: Github,
      url: "https://github.com/ankujpandey",
    },
    {
      Icon: Linkedin,
      url: "https://www.linkedin.com/in/ankuj-pandey",
    },
    {
      Icon: Instagram,
      url: "https://www.instagram.com/ankujpandey/",
    },
    // {
    //   Icon: SiLeetcode,
    //   url: "mailto:ankuj.mca20.du@gmail.com",
    // },
    {
      Icon: Mail,
      url: "mailto:ankuj.mca20.du@gmail.com",
    },
  ];


  return (
    <div
      className={`relative isolate min-h-screen transition-colors duration-300 ${
        isDarkMode ? "text-white" : "text-slate-900"
      }`}>
      <AmbientBackground isDarkMode={isDarkMode} />
      <ToastContainer />

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isDarkMode
            ? "bg-slate-900/80 backdrop-blur-md border-b border-slate-700"
            : "bg-white/80 backdrop-blur-md border-b border-orange-200"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => scrollToSection("home")}
              className={`font-bold text-xl transition-all duration-300 hover:scale-105 ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 bg-clip-text text-transparent animate-pulse"
                  : "bg-gradient-to-r from-orange-600 via-rose-600 to-emerald-600 bg-clip-text text-transparent animate-pulse"
              }`}>
              AP.dev
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {[
                "home",
                "about",
                "skills",
                "offerings",
                "projects",
                "qualifications",
                "experience",
                "contact",
              ].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-all duration-200 hover:scale-105 ${
                    activeSection === item
                      ? `${
                          isDarkMode
                            ? "text-amber-400 font-medium transform scale-105"
                            : "text-orange-600 font-medium transform scale-105"
                        }`
                      : `${
                          isDarkMode
                            ? "text-slate-300 hover:text-amber-400"
                            : "text-slate-600 hover:text-orange-600"
                        }`
                  }`}>
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                  isDarkMode
                    ? "bg-slate-800 text-yellow-400 hover:bg-slate-700"
                    : "bg-orange-100 text-slate-600 hover:bg-orange-200"
                }`}>
                {isDarkMode ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden transition-transform duration-200 hover:scale-110"
                onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div
              className={`md:hidden py-4 border-t transition-all duration-300 ${
                isDarkMode ? "border-slate-700" : "border-orange-200"
              }`}>
              {[
                "home",
                "about",
                "skills",
                "offerings",
                "projects",
                "qualifications",
                "experience",
                "contact",
              ].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block w-full text-left py-2 capitalize transition-colors duration-200 ${
                    isDarkMode
                      ? "text-slate-300 hover:text-amber-400"
                      : "text-slate-600 hover:text-orange-600"
                  }`}>
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-16 min-h-screen flex items-center relative overflow-hidden">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Mobile: Image First */}
            <div className="relative flex justify-center lg:justify-end order-1 lg:order-2 pt-6 sm:pt-8 lg:pt-0 lg:pb-12">
              <HeroPortrait isDarkMode={isDarkMode} />
            </div>

            {/* Mobile: Content Second */}
            <div className="space-y-6 sm:space-y-8 text-center lg:text-left order-2 lg:order-1">
              <div className="space-y-4">
                <div className="animate-fade-in-up">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 mb-4 text-xs sm:text-sm font-medium ring-1 backdrop-blur ${
                      isDarkMode
                        ? "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30"
                        : "bg-emerald-50/80 text-emerald-700 ring-emerald-200"
                    }`}>
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    Open to new opportunities
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
                    <span
                      className={`bg-clip-text text-transparent animate-gradient-x ${
                        isDarkMode
                          ? "bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500"
                          : "bg-gradient-to-r from-orange-600 via-rose-600 to-emerald-600"
                      }`}>
                      Hello, I'm
                    </span>
                    <br />
                    <span
                      className={`animate-slide-in-right ${
                        isDarkMode ? "text-white" : "text-slate-800"
                      }`}>
                      Ankuj Pandey
                    </span>
                  </h1>
                </div>

                <div className="animate-fade-in-up animation-delay-200">
                  <p
                    className={`text-lg sm:text-xl lg:text-2xl font-semibold min-h-[1.75em] ${
                      isDarkMode ? "text-amber-400" : "text-orange-600"
                    }`}>
                    <TypingRoles roles={HERO_ROLES} />
                  </p>
                </div>

                <div className="animate-fade-in-up animation-delay-400">
                  <p
                    className={`text-base sm:text-lg max-w-lg leading-relaxed mx-auto lg:mx-0 ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}>
                    I build reliable full-stack products end to end, from
                    multi-channel campaign platforms and payment integrations to
                    clean, fast React interfaces.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-600">
                <Button
                  size="lg"
                  className={`group text-white font-semibold px-7 transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg ${
                    isDarkMode
                      ? "bg-gradient-to-r from-amber-500 to-orange-600 shadow-amber-500/30 hover:shadow-amber-500/50"
                      : "bg-gradient-to-r from-orange-600 to-rose-600 shadow-orange-500/30 hover:shadow-xl hover:shadow-rose-500/40"
                  }`}
                  onClick={() => scrollToSection("projects")}>
                  View My Work
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <a
                  href="/Ankuj_Resume.pdf"
                  download
                  // variant="outline"
                  // size="lg"
                  className={`inline-flex items-center justify-center border-2 font-semibold rounded-md h-11 px-7 transition-all duration-300 transform hover:-translate-y-0.5 ${
                    isDarkMode
                      ? "border-amber-500/60 text-amber-300 bg-slate-900/40 hover:bg-amber-500/10"
                      : "border-orange-500 text-orange-700 bg-white/70 hover:bg-orange-50"
                  }`}>
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </div>

              <div className="flex justify-center lg:justify-start space-x-6 animate-fade-in-up animation-delay-800">
                {socialLinks.map(({ Icon, url }, index) => (
                  <Link
                    key={index}
                    href={url}
                    target="_blank"
                    className={`p-2.5 rounded-full ring-1 transition-all duration-300 hover:-translate-y-1 ${
                      isDarkMode
                        ? "text-slate-300 ring-slate-700 bg-slate-800/60 hover:text-amber-400 hover:ring-amber-500/60"
                        : "text-slate-600 ring-orange-200 bg-white/70 hover:text-white hover:bg-gradient-to-br hover:from-orange-500 hover:to-rose-500 hover:ring-transparent hover:shadow-lg hover:shadow-orange-500/30"
                    }`}>
                    <Icon className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 animate-fade-in-up animation-delay-1000">
            {HERO_STATS.map(stat => (
              <div
                key={stat.label}
                className={`rounded-2xl px-4 py-4 sm:py-5 text-center ring-1 transition-transform duration-300 hover:-translate-y-1 ${
                  isDarkMode
                    ? "bg-slate-800/90 ring-slate-700"
                    : "bg-white/95 ring-orange-100 shadow-sm"
                }`}>
                <p
                  className={`text-2xl sm:text-3xl font-extrabold bg-clip-text text-transparent ${
                    isDarkMode
                      ? "bg-gradient-to-r from-amber-400 to-orange-500"
                      : "bg-gradient-to-r from-orange-600 to-rose-600"
                  }`}>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p
                  className={`mt-1 text-xs sm:text-sm font-medium ${
                    isDarkMode ? "text-slate-300" : "text-slate-600"
                  }`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center animate-bounce">
            <button
              onClick={() => scrollToSection("about")}
              className={`transition-colors duration-300 hover:scale-110 transform ${
                isDarkMode
                  ? "text-slate-400 hover:text-cyan-400"
                  : "text-slate-400 hover:text-orange-600"
              }`}>
              <ChevronDown className="h-8 w-8" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className={`py-12 sm:py-20 transition-colors duration-300 ${
          isDarkMode ? "bg-slate-900/30" : "bg-white/40"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              About Me
            </h2>
            <div
              className={`w-20 h-1 mx-auto ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}></div>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1 text-justify">
              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}>
                I'm a passionate <strong>full-stack web developer</strong> with
                a strong grasp of both frontend and backend technologies. I
                specialize in{" "}
                <strong>TypeScript, Node.js, React/Next.js and MySQL</strong>, and
                enjoy building robust, scalable, and maintainable applications,
                from payment and KYC integrations to multi-channel campaign
                platforms.
              </p>
              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}>
                I'm always eager to learn new technologies and continuously
                improve my development skills while focusing on delivering clean
                code and impactful user experiences.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {[
                  { label: "Location", value: "Gurugram, India" },
                  { label: "Experience", value: "3+ Years" },
                  { label: "Email", value: "ankuj.mca20.du@gmail.com" },
                  { label: "Availability", value: "Open to opportunities" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="transform hover:scale-105 transition-transform duration-300">
                    <h3
                      className={`font-semibold mb-2 ${
                        isDarkMode ? "text-white" : "text-slate-800"
                      }`}>
                      {item.label}
                    </h3>
                    <p
                      className={
                        isDarkMode ? "text-slate-300" : "text-slate-600"
                      }>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="relative transform hover:scale-105 transition-transform duration-500 max-w-md mx-auto shadow-xl overflow-hidden rounded-lg lg:max-w-none">
                <video
                  src="/developer1.mp4"
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <div
                  className={`absolute inset-0 rounded-lg ${
                    isDarkMode
                      ? "bg-gradient-to-t from-cyan-600/20 to-transparent"
                      : "bg-gradient-to-t from-orange-600/20 to-transparent"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className={`py-12 sm:py-20 transition-colors duration-300 ${
          isDarkMode ? "bg-transparent" : "bg-orange-50/30"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              Skills & Technologies
            </h2>
            <div
              className={`w-20 h-1 mx-auto ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}></div>
          </Reveal>


          <div className="grid md:grid-cols-10 gap-5 sm:gap-6">
            {skillGroups.map((group, groupIndex) => (
              <Reveal
                key={group.title}
                delay={groupIndex * 120}
                className={group.cardSpan}>
                <div
                  className={`h-full rounded-2xl p-4 sm:p-6 ring-1 ${
                    isDarkMode
                      ? "bg-slate-800/70 ring-slate-700"
                      : "bg-white/80 ring-orange-100 shadow-sm"
                  }`}>
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md ${
                        isDarkMode
                          ? "bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-500/20"
                          : "bg-gradient-to-br from-orange-500 to-rose-500 shadow-orange-500/30"
                      }`}>
                      <group.icon className="h-4 w-4" />
                    </span>
                    <h3
                      className={`text-base font-bold ${
                        isDarkMode ? "text-white" : "text-slate-800"
                      }`}>
                      {group.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {group.skills.map(skill => (
                      <div
                        key={skill.name}
                        title={skill.name}
                        className={`group/skill grow ${group.tileBasis} flex flex-col items-center justify-center gap-1.5 rounded-xl px-1 py-3 ring-1 transition-all duration-300 hover:-translate-y-1 ${
                          isDarkMode
                            ? "ring-slate-700 hover:ring-amber-500/60"
                            : "ring-transparent hover:bg-white hover:shadow-md hover:ring-orange-200"
                        }`}
                        style={{
                          backgroundColor: `${skill.color}${isDarkMode ? "22" : "14"}`,
                        }}>
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-white shadow-sm transition-transform duration-300 group-hover/skill:rotate-[-8deg] group-hover/skill:scale-110"
                          style={{ backgroundColor: skill.color }}>
                          <skill.icon />
                        </span>
                        <span
                          className={`w-full truncate text-center text-[11px] sm:text-xs font-semibold ${
                            isDarkMode ? "text-slate-200" : "text-slate-700"
                          }`}>
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section
        id="offerings"
        className={`py-12 sm:py-20 transition-colors duration-300 ${
          isDarkMode ? "bg-slate-900/30" : "bg-white/40"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              What I Offer
            </h2>
            <div
              className={`w-20 h-1 mx-auto ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}></div>
            {/* <p
              className={`mt-6 text-lg max-w-3xl mx-auto ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}>
              Comprehensive web development services tailored to bring your
              ideas to life with modern technologies and best practices.
            </p> */}
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {offerings.map((offering, index) => {
              const IconComponent = offering.icon;
              return (
                <Reveal key={index} delay={index * 120}>
                <Card
                  className={`h-full border-0 shadow-lg transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden ${
                    isDarkMode
                      ? "bg-slate-800 hover:shadow-amber-500/20 hover:shadow-2xl"
                      : "bg-white hover:shadow-2xl hover:shadow-orange-500/20"
                  }`}>
                  <div
                    className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                      isDarkMode
                        ? "bg-gradient-to-r from-amber-500 to-orange-600"
                        : "bg-gradient-to-r from-orange-500 to-rose-500"
                    }`}
                  />
                  <CardContent className="p-6">
                    <div
                      className={`mb-4 p-3 rounded-lg w-fit transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 ${
                        isDarkMode
                          ? "bg-amber-500/15 ring-1 ring-amber-500/30"
                          : "bg-gradient-to-r from-orange-100 to-rose-100"
                      }`}>
                      <IconComponent
                        className={`h-6 w-6 ${
                          isDarkMode ? "text-amber-400" : "text-orange-600"
                        }`}
                      />
                    </div>
                    <h3
                      className={`text-xl font-semibold mb-3 ${
                        isDarkMode ? "text-white" : "text-slate-800"
                      }`}>
                      {offering.title}
                    </h3>
                    <p
                      className={`mb-4 ${
                        isDarkMode ? "text-slate-300" : "text-slate-600"
                      }`}>
                      {offering.description}
                    </p>
                    <ul className="space-y-2">
                      {offering.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className={`flex items-center text-sm ${
                            isDarkMode ? "text-slate-400" : "text-slate-500"
                          }`}>
                          <Target
                            className={`h-3 w-3 mr-2 ${
                              isDarkMode ? "text-amber-400" : "text-orange-500"
                            }`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className={`py-12 sm:py-20 transition-colors duration-300 ${
          isDarkMode ? "bg-transparent" : "bg-orange-50/30"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              Featured Projects
            </h2>
            <div
              className={`w-20 h-1 mx-auto ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}></div>
          </Reveal>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {PROJECT_FILTERS.map(filter => {
              const active = projectFilter === filter;
              const count =
                filter === "All"
                  ? projects.length
                  : projects.filter(p => p.category === filter).length;
              return (
                <button
                  key={filter}
                  onClick={() => setProjectFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? isDarkMode
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/30"
                        : "bg-gradient-to-r from-orange-600 to-rose-600 text-white shadow-lg shadow-orange-500/30"
                      : isDarkMode
                      ? "bg-slate-800 text-slate-300 ring-1 ring-slate-700 hover:ring-amber-500/60"
                      : "bg-white text-slate-600 ring-1 ring-orange-200 hover:ring-orange-400"
                  }`}>
                  {filter}
                  <span className="ml-1.5 opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {visibleProjects.map((project, index) => (
              <Reveal key={`${projectFilter}-${project.title}`} delay={(index % 3) * 120}>
                <FeaturedProjectCard
                  project={project}
                  isDarkMode={isDarkMode}
                  bannerIndex={Math.max(bannerSlots.indexOf(project.title), 0)}
                />
              </Reveal>
            ))}
          </div>

          <GithubRepos repos={repos} isDarkMode={isDarkMode} />
        </div>
      </section>

      {/* Qualifications Section */}
      <section
        id="qualifications"
        className={`py-12 sm:py-20 transition-colors duration-300 ${
          isDarkMode ? "bg-slate-900/30" : "bg-white/40"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              Education & Certifications
            </h2>
            <div
              className={`w-20 h-1 mx-auto ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}></div>
            <p
              className={`mt-4 text-sm ${
                isDarkMode ? "text-slate-400" : "text-slate-500"
              }`}>
              💡 Click on any card to view certificate details
            </p>
          </Reveal>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {qualifications.map((qual, index) => {
                const IconComponent = qual.icon;
                const isFlipped = flippedCards[index];

                return (
                  <div key={index} className="perspective-1000 h-[280px]">
                    <div
                      className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
                        isFlipped ? "rotate-y-180" : ""
                      }`}
                      onClick={() => toggleCardFlip(index)}>
                      {/* Front of card */}
                      <Card
                        className={`absolute inset-0 w-full h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 backface-hidden ${
                          isDarkMode ? "bg-slate-800" : "bg-white"
                        }`}>
                        <CardContent className="p-6 h-full flex flex-col">
                          <div className="flex items-start space-x-4 flex-1">
                            <div
                              className={`p-3 rounded-lg flex-shrink-0 ${
                                isDarkMode
                                  ? "bg-amber-500/15 ring-1 ring-amber-500/30"
                                  : "bg-gradient-to-r from-orange-100 to-rose-100"
                              }`}>
                              <IconComponent
                                className={`h-6 w-6 ${
                                  isDarkMode
                                    ? "text-amber-400"
                                    : "text-orange-600"
                                }`}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-2">
                                <span
                                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                                    (isDarkMode
                                      ? {
                                          Education: "bg-amber-500/15 text-amber-300 ring-amber-500/40",
                                          Internship: "bg-sky-500/15 text-sky-300 ring-sky-500/40",
                                          Certificate: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/40",
                                        }
                                      : {
                                          Education: "bg-orange-50 text-orange-700 ring-orange-200",
                                          Internship: "bg-sky-50 text-sky-700 ring-sky-200",
                                          Certificate: "bg-emerald-50 text-emerald-700 ring-emerald-200",
                                        })[qual.type as "Education" | "Internship" | "Certificate"] ??
                                    (isDarkMode
                                      ? "bg-slate-700 text-slate-200 ring-slate-500"
                                      : "bg-slate-50 text-slate-700 ring-slate-200")
                                  }`}>
                                  {qual.type}
                                </span>
                                <div
                                  className={`flex items-center text-xs ${
                                    isDarkMode
                                      ? "text-slate-400"
                                      : "text-slate-500"
                                  }`}>
                                  <Calendar className="h-3 w-3 mr-1" />
                                  {qual.period}
                                </div>
                              </div>
                              <h3
                                className={`text-lg font-semibold mb-1 ${
                                  isDarkMode ? "text-white" : "text-slate-800"
                                }`}>
                                {qual.title}
                              </h3>
                              <p
                                className={`font-medium mb-2 ${
                                  isDarkMode
                                    ? "text-amber-400"
                                    : "text-orange-600"
                                }`}>
                                {qual.institution}
                              </p>
                              <div
                                className={`flex items-center text-xs mb-3 ${
                                  isDarkMode
                                    ? "text-slate-400"
                                    : "text-slate-500"
                                }`}>
                                <MapPin className="h-3 w-3 mr-1" />
                                {qual.location}
                              </div>
                              <p
                                className={`text-sm ${
                                  isDarkMode
                                    ? "text-slate-300"
                                    : "text-slate-600"
                                }`}>
                                {qual.description}
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 text-center">
                            <p
                              className={`text-xs ${
                                isDarkMode ? "text-slate-400" : "text-slate-500"
                              }`}>
                              Click to view details →
                            </p>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Back of card - Certificate Images Only */}
                      <Card
                        className={`absolute inset-0 w-full h-full border-0 shadow-lg rotate-y-180 backface-hidden overflow-hidden ${
                          isDarkMode ? "bg-slate-800" : "bg-white"
                        }`}>
                        <CardContent className="p-0 h-full">
                          {qual.type === "Education" ? (
                            // Education Details
                            <div className="h-full flex flex-col p-4 overflow-auto">
                              <h4
                                className={`text-lg font-semibold mb-2 ${
                                  isDarkMode ? "text-white" : "text-slate-800"
                                }`}>
                                Academic Details
                              </h4>
                              <ul className="space-y-1 text-sm flex-1">
                                {qual.certificateDetails?.gpa && (
                                  <li
                                    className={
                                      isDarkMode
                                        ? "text-slate-300"
                                        : "text-slate-600"
                                    }>
                                    <strong>GPA:</strong>{" "}
                                    {qual.certificateDetails.gpa}
                                  </li>
                                )}
                                {qual.certificateDetails?.honors && (
                                  <li
                                    className={
                                      isDarkMode
                                        ? "text-slate-300"
                                        : "text-slate-600"
                                    }>
                                    <strong>Honors:</strong>{" "}
                                    {qual.certificateDetails.honors}
                                  </li>
                                )}
                                {qual.certificateDetails?.relevantCourses &&
                                  qual.certificateDetails?.relevantCourses
                                    ?.length > 0 && (
                                    <li
                                      className={
                                        isDarkMode
                                          ? "text-slate-300"
                                          : "text-slate-600"
                                      }>
                                      <strong>Relevant Courses:</strong>{" "}
                                      {qual.certificateDetails.relevantCourses.join(
                                        ", "
                                      )}
                                    </li>
                                  )}
                                {qual.certificateDetails?.projects &&
                                  qual.certificateDetails?.projects?.length >
                                    0 && (
                                    <li
                                      className={
                                        isDarkMode
                                          ? "text-slate-300"
                                          : "text-slate-600"
                                      }>
                                      <strong>Projects:</strong>{" "}
                                      {qual.certificateDetails?.projects.join(
                                        ", "
                                      )}
                                    </li>
                                  )}
                                {qual.certificateDetails?.achievements &&
                                  qual.certificateDetails?.achievements
                                    ?.length > 0 && (
                                    <li
                                      className={
                                        isDarkMode
                                          ? "text-slate-300"
                                          : "text-slate-600"
                                      }>
                                      <strong>Achievements:</strong>{" "}
                                      {qual.certificateDetails?.achievements.join(
                                        ", "
                                      )}
                                    </li>
                                  )}
                                {/* Fallback */}
                                {!qual.certificateDetails?.gpa &&
                                  !qual.certificateDetails?.honors &&
                                  (!qual.certificateDetails?.relevantCourses ||
                                    qual.certificateDetails.relevantCourses
                                      .length === 0) &&
                                  (!qual.certificateDetails?.projects ||
                                    qual.certificateDetails.projects.length ===
                                      0) &&
                                  (!qual.certificateDetails?.achievements ||
                                    qual.certificateDetails.achievements
                                      .length === 0) && (
                                    <li
                                      className={
                                        isDarkMode
                                          ? "text-slate-300"
                                          : "text-slate-600"
                                      }>
                                      Focused on foundational knowledge and
                                      practical application.
                                    </li>
                                  )}
                              </ul>
                              <div className="mt-4 text-center">
                                <p
                                  className={`text-xs ${
                                    isDarkMode
                                      ? "text-slate-400"
                                      : "text-slate-500"
                                  }`}>
                                  Click to go back →
                                </p>
                              </div>
                            </div>
                          ) : (
                            // Non-Education Certificate Images
                            <div className="h-full relative">
                              {qual.certificateImages?.length > 0 ? (
                                <div className="h-full relative">
                                  <Image
                                    src={
                                      qual.certificateImages[0] ||
                                      "/placeholder.svg"
                                    }
                                    alt={`${qual.title} Certificate`}
                                    fill
                                    className="object-contain p-4"
                                  />

                                  {qual.certificateImages.length > 1 && (
                                    <>
                                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                        {qual.certificateImages.map(
                                          (_, imgIndex) => (
                                            <div
                                              key={imgIndex}
                                              className={`w-2 h-2 rounded-full ${
                                                imgIndex === 0
                                                  ? "bg-white"
                                                  : "bg-white/50"
                                              }`}
                                            />
                                          )
                                        )}
                                      </div>
                                      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                                        {qual.certificateImages.length}{" "}
                                        certificates
                                      </div>
                                    </>
                                  )}
                                </div>
                              ) : (
                                <div className="h-full flex items-center justify-center">
                                  <div className="text-center">
                                    <Award
                                      className={`h-16 w-16 mx-auto mb-4 ${
                                        isDarkMode
                                          ? "text-slate-600"
                                          : "text-slate-400"
                                      }`}
                                    />
                                    <p
                                      className={`text-sm ${
                                        isDarkMode
                                          ? "text-slate-400"
                                          : "text-slate-500"
                                      }`}>
                                      Certificate image coming soon
                                    </p>
                                  </div>
                                </div>
                              )}

                              <div className="absolute top-4 left-4">
                                <button
                                  className={`text-xs px-2 py-1 rounded ${
                                    isDarkMode
                                      ? "bg-slate-700 text-slate-300"
                                      : "bg-white/80 text-slate-600"
                                  }`}>
                                  ← Click to go back
                                </button>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      {/* <section
        id="experience"
        className={`py-12 sm:py-20 transition-colors duration-300 ${isDarkMode ? "bg-transparent" : "bg-orange-50/30"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${isDarkMode ? "text-white" : "text-slate-800"}`}
            >
              Work Experience
            </h2>
            <div
              className={`w-20 h-1 mx-auto ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}
            ></div>
          </Reveal>

          <div className="max-w-4xl mx-auto">
            {experience.map((exp, index) => (
              <div key={index} className="relative">
                {index !== experience.length - 1 && (
                  <div
                    className={`absolute left-4 sm:left-6 top-16 w-0.5 h-full ${
                      isDarkMode
                        ? "bg-gradient-to-b from-amber-600 to-orange-600"
                        : "bg-gradient-to-b from-orange-600 to-rose-600"
                    }`}
                  ></div>
                )}

                <div className="flex items-start space-x-4 sm:space-x-6 mb-8 sm:mb-12">
                  <div
                    className={`flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transform hover:scale-110 transition-transform duration-300 ${
                      isDarkMode
                        ? "bg-gradient-to-r from-amber-600 to-orange-600"
                        : "bg-gradient-to-r from-orange-600 to-rose-600"
                    }`}
                  >
                    <div className="w-3 h-3 sm:w-6 sm:h-6 bg-white rounded-full"></div>
                  </div>

                  <Card
                    className={`flex-1 border-0 shadow-lg transform hover:scale-105 transition-transform duration-300 ${
                      isDarkMode ? "bg-slate-800" : "bg-white"
                    }`}
                  >
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                        <h3
                          className={`text-lg sm:text-xl font-semibold ${isDarkMode ? "text-white" : "text-slate-800"}`}
                        >
                          {exp.title}
                        </h3>
                        <Badge
                          variant="outline"
                          className="w-fit mt-2 sm:mt-0 text-xs sm:text-sm"
                        >
                          {exp.period}
                        </Badge>
                      </div>
                      <p
                        className={`font-medium mb-3 text-sm sm:text-base ${
                          isDarkMode ? "text-cyan-400" : "text-orange-600"
                        }`}
                      >
                        {exp.company}
                      </p>
                      <p
                        className={`leading-relaxed text-sm sm:text-base ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}
                      >
                        {exp.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section
        id="experience"
        className={`py-12 sm:py-20 transition-colors duration-300 ${
          isDarkMode ? "bg-transparent" : "bg-orange-50/30"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              Work Experience
            </h2>
            <div
              className={`w-20 h-1 mx-auto ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}></div>
            <p
              className={`mt-4 text-sm ${
                isDarkMode ? "text-slate-400" : "text-slate-500"
              }`}>
              Tap a role to explore the projects behind it
            </p>
          </Reveal>

          <div className="max-w-4xl mx-auto">
            {experience.map((exp, index) => {
              const isExpanded = !!expandedExperience[index];

              return (
                <Reveal key={index} delay={80} className="relative">
                  {index !== experience.length - 1 && (
                    <div
                      className={`absolute left-[15px] sm:left-[23px] top-12 bottom-0 w-0.5 ${
                        isDarkMode
                          ? "bg-gradient-to-b from-amber-500/70 to-slate-700"
                          : "bg-gradient-to-b from-orange-400 to-orange-100"
                      }`}
                    />
                  )}

                  <div className="flex items-start gap-4 sm:gap-6 pb-8 sm:pb-10">
                    {/* Timeline dot: hollow when closed, filled + glowing when open */}
                    <div className="relative flex-shrink-0 mt-5">
                      {isExpanded && (
                        <span
                          className={`absolute inset-0 rounded-full animate-ping ${
                            isDarkMode ? "bg-amber-500/30" : "bg-orange-400/30"
                          }`}
                        />
                      )}
                      <div
                        className={`relative w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isExpanded
                            ? isDarkMode
                              ? "bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/40"
                              : "bg-gradient-to-br from-orange-500 to-rose-600 shadow-lg shadow-orange-500/40"
                            : isDarkMode
                            ? "bg-slate-800 ring-2 ring-amber-500/60"
                            : "bg-white ring-2 ring-orange-300"
                        }`}>
                        <Briefcase
                          className={`h-3.5 w-3.5 sm:h-5 sm:w-5 transition-colors duration-300 ${
                            isExpanded
                              ? "text-white"
                              : isDarkMode
                              ? "text-amber-400"
                              : "text-orange-500"
                          }`}
                        />
                      </div>
                    </div>

                    <div
                      className={`group/exp relative flex-1 min-w-0 rounded-2xl overflow-hidden transition-all duration-300 ${
                        isDarkMode ? "bg-slate-800" : "bg-white"
                      } ${
                        isExpanded
                          ? isDarkMode
                            ? "ring-2 ring-amber-500/70 shadow-xl shadow-amber-500/10"
                            : "ring-2 ring-orange-400 shadow-xl shadow-orange-500/15"
                          : isDarkMode
                          ? "ring-1 ring-slate-700 shadow-md hover:ring-amber-500/50 hover:shadow-lg hover:-translate-y-0.5"
                          : "ring-1 ring-orange-100 shadow-md hover:ring-orange-300 hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-0.5"
                      }`}>
                      {/* Accent bar: grows in on hover, stays when open */}
                      <span
                        className={`absolute left-0 top-0 h-full w-1 origin-top transition-transform duration-300 ${
                          isDarkMode
                            ? "bg-gradient-to-b from-amber-400 to-orange-600"
                            : "bg-gradient-to-b from-orange-500 to-rose-500"
                        } ${
                          isExpanded
                            ? "scale-y-100"
                            : "scale-y-0 group-hover/exp:scale-y-100"
                        }`}
                      />

                      {/* Header: the clickable dropdown trigger */}
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExperience(index)}
                        className={`w-full text-left p-4 sm:p-6 transition-colors duration-300 ${
                          isExpanded
                            ? isDarkMode
                              ? "bg-amber-500/5"
                              : "bg-orange-50/70"
                            : ""
                        }`}>
                        <div className="flex items-start gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                className={`text-lg sm:text-xl font-bold ${
                                  isDarkMode ? "text-white" : "text-slate-800"
                                }`}>
                                {exp.title}
                              </h3>
                              {exp.period.includes("Present") && (
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                    isDarkMode
                                      ? "bg-emerald-500/15 text-emerald-300"
                                      : "bg-emerald-50 text-emerald-700"
                                  }`}>
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                  Current
                                </span>
                              )}
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                              <p
                                className={`font-semibold text-sm sm:text-base ${
                                  isDarkMode ? "text-amber-400" : "text-orange-600"
                                }`}>
                                {exp.company}
                              </p>
                              <span
                                className={`inline-flex items-center gap-1 text-xs sm:text-sm ${
                                  isDarkMode ? "text-slate-400" : "text-slate-500"
                                }`}>
                                <Calendar className="h-3.5 w-3.5" />
                                {exp.period}
                              </span>
                            </div>
                            <p
                              className={`mt-3 leading-relaxed text-sm sm:text-base ${
                                isDarkMode ? "text-slate-300" : "text-slate-600"
                              }`}>
                              {isExpanded
                                ? exp.fullDescription
                                : exp.shortDescription}
                            </p>
                          </div>

                          {/* Chevron button: outlined when closed, filled when open */}
                          <span
                            aria-hidden
                            className={`flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
                              isExpanded
                                ? isDarkMode
                                  ? "bg-gradient-to-br from-amber-500 to-orange-600 text-white rotate-180"
                                  : "bg-gradient-to-br from-orange-500 to-rose-500 text-white rotate-180"
                                : isDarkMode
                                ? "ring-1 ring-slate-600 text-slate-300 group-hover/exp:ring-amber-500 group-hover/exp:text-amber-400"
                                : "ring-1 ring-orange-200 text-orange-500 group-hover/exp:bg-orange-50 group-hover/exp:ring-orange-400"
                            }`}>
                            <ChevronDown className="h-5 w-5" />
                          </span>
                        </div>

                        {!isExpanded && (
                          <span
                            className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-300 ${
                              isDarkMode
                                ? "bg-slate-700/70 text-slate-300 group-hover/exp:bg-amber-500/15 group-hover/exp:text-amber-300"
                                : "bg-orange-50 text-orange-700 group-hover/exp:bg-orange-100"
                            }`}>
                            View {exp.detailedProjects.length} key projects
                            <ChevronDown className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>

                      {/* Body: animated open/close */}
                      <div
                        className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}>
                        <div className="overflow-hidden" inert={!isExpanded}>
                          <div
                            className={`px-4 sm:px-6 pb-5 sm:pb-6 pt-4 space-y-5 border-t ${
                              isDarkMode ? "border-slate-700" : "border-orange-100"
                            }`}>
                            <div>
                              <h4
                                className={`text-xs font-bold uppercase tracking-wider mb-2.5 ${
                                  isDarkMode ? "text-slate-400" : "text-slate-500"
                                }`}>
                                Tech Stack
                              </h4>
                              <div className="flex flex-wrap gap-1.5">
                                {exp.techStack.map(tech => (
                                  <span
                                    key={tech}
                                    className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                                      isDarkMode
                                        ? "bg-slate-700 text-slate-300"
                                        : "bg-orange-50 text-orange-700 ring-1 ring-orange-100"
                                    }`}>
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4
                                className={`text-xs font-bold uppercase tracking-wider mb-2.5 ${
                                  isDarkMode ? "text-slate-400" : "text-slate-500"
                                }`}>
                                Key Projects
                              </h4>
                              <div className="space-y-2">
                                {exp.detailedProjects.map((project, projectIndex) => {
                                  const projectKey = `${index}-${projectIndex}`;
                                  const isOpen = !!expandedProjects[projectKey];

                                  return (
                                    <div
                                      key={projectKey}
                                      className={`rounded-xl transition-all duration-300 ${
                                        isOpen
                                          ? isDarkMode
                                            ? "bg-slate-900/60 ring-1 ring-amber-500/50"
                                            : "bg-orange-50/60 ring-1 ring-orange-300"
                                          : isDarkMode
                                          ? "ring-1 ring-slate-700 hover:ring-slate-500 hover:bg-slate-700/40"
                                          : "ring-1 ring-slate-200 hover:ring-orange-200 hover:bg-orange-50/40"
                                      }`}>
                                      <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => toggleProject(index, projectIndex)}
                                        className="group/proj w-full flex items-center gap-3 px-3 py-2.5 text-left">
                                        <span
                                          className={`flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold transition-colors duration-300 ${
                                            isOpen
                                              ? isDarkMode
                                                ? "bg-amber-500 text-slate-900"
                                                : "bg-orange-500 text-white"
                                              : isDarkMode
                                              ? "bg-slate-700 text-slate-300"
                                              : "bg-orange-100 text-orange-700"
                                          }`}>
                                          {projectIndex + 1}
                                        </span>
                                        <span className="flex-1 min-w-0">
                                          <span
                                            className={`block text-sm font-semibold leading-snug sm:truncate ${
                                              isDarkMode ? "text-slate-100" : "text-slate-800"
                                            }`}>
                                            {project.title}
                                          </span>
                                          <span
                                            className={`block text-[11px] ${
                                              isDarkMode ? "text-slate-500" : "text-slate-400"
                                            }`}>
                                            {project.period}
                                          </span>
                                        </span>
                                        <ChevronDown
                                          className={`flex-shrink-0 h-4 w-4 transition-all duration-300 ${
                                            isOpen ? "rotate-180" : ""
                                          } ${
                                            isOpen
                                              ? isDarkMode
                                                ? "text-amber-400"
                                                : "text-orange-600"
                                              : isDarkMode
                                              ? "text-slate-500 group-hover/proj:text-slate-300"
                                              : "text-slate-400 group-hover/proj:text-orange-500"
                                          }`}
                                        />
                                      </button>

                                      <div
                                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                        }`}>
                                        <div className="overflow-hidden">
                                          <div className="px-3 pb-3 sm:pl-12 space-y-3">
                                            <div>
                                              <p
                                                className={`flex items-center gap-1.5 text-xs font-bold mb-1 ${
                                                  isDarkMode ? "text-white" : "text-slate-800"
                                                }`}>
                                                <Code className="h-3.5 w-3.5" /> What I did
                                              </p>
                                              <p
                                                className={`text-sm leading-relaxed ${
                                                  isDarkMode ? "text-slate-300" : "text-slate-600"
                                                }`}>
                                                {project.description}
                                              </p>
                                            </div>
                                            <div
                                              className={`rounded-lg px-3 py-2 ${
                                                isDarkMode
                                                  ? "bg-emerald-500/10"
                                                  : "bg-emerald-50"
                                              }`}>
                                              <p
                                                className={`flex items-center gap-1.5 text-xs font-bold mb-0.5 ${
                                                  isDarkMode ? "text-emerald-300" : "text-emerald-700"
                                                }`}>
                                                <Award className="h-3.5 w-3.5" /> Impact
                                              </p>
                                              <p
                                                className={`text-sm ${
                                                  isDarkMode ? "text-emerald-100/90" : "text-emerald-900"
                                                }`}>
                                                {project.outcome}
                                              </p>
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                              {project.techStack.map(tech => (
                                                <span
                                                  key={tech}
                                                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${
                                                    isDarkMode
                                                      ? "ring-slate-600 text-slate-400"
                                                      : "ring-orange-200 text-orange-700 bg-white"
                                                  }`}>
                                                  {tech}
                                                </span>
                                              ))}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleExperience(index)}
                              className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors duration-300 ${
                                isDarkMode
                                  ? "text-slate-400 hover:bg-slate-700 hover:text-slate-200"
                                  : "text-slate-500 hover:bg-orange-50 hover:text-orange-700"
                              }`}>
                              Show less
                              <ChevronDown className="h-3.5 w-3.5 rotate-180" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className={`py-12 sm:py-20 transition-colors duration-300 ${
          isDarkMode ? "bg-slate-900/30" : "bg-white/40"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              Get In Touch
            </h2>
            <div
              className={`w-20 h-1 mx-auto mb-6 ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}></div>
            <p
              className={`text-base sm:text-lg max-w-2xl mx-auto ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}>
              I'm always interested in new opportunities and exciting projects.
              Let's discuss how we can work together!
            </p>
          </Reveal>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <div className="space-y-6 sm:space-y-8 md:pt-8">
                {[
                  {
                    icon: Mail,
                    title: "Email",
                    value: "ankuj.mca20.du@gmail.com",
                  },
                  {
                    icon: Linkedin,
                    title: "LinkedIn",
                    value: "linkedin.com/in/ankuj-pandey",
                  },
                  {
                    icon: Github,
                    title: "GitHub",
                    value: "github.com/ankujpandey",
                  },
                ].map((contact, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 transform hover:scale-105 transition-transform duration-300">
                    <div
                      className={`p-3 rounded-lg ${
                        isDarkMode
                          ? "bg-gradient-to-r from-cyan-100 to-blue-100"
                          : "bg-gradient-to-r from-orange-100 to-rose-100"
                      }`}>
                      <contact.icon
                        className={`h-5 w-5 sm:h-6 sm:w-6 ${
                          isDarkMode ? "text-cyan-600" : "text-orange-600"
                        }`}
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-semibold ${
                          isDarkMode ? "text-white" : "text-slate-800"
                        }`}>
                        {contact.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-base ${
                          isDarkMode ? "text-slate-300" : "text-slate-600"
                        }`}>
                        {contact.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Card
                className={`border-0 shadow-xl transform hover:scale-105 transition-transform duration-300 ${
                  isDarkMode ? "bg-slate-800" : "bg-white"
                }`}>
                <CardContent className="p-6 sm:p-8">
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 sm:space-y-6">
                    <div>
                      <label
                        className={`block text-sm font-medium mb-2 ${
                          isDarkMode ? "text-slate-300" : "text-slate-700"
                        }`}>
                        Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e =>
                          handleInputChange("name", e.target.value)
                        }
                        className={`w-full px-4 py-3 border rounded-lg transition-all duration-300 ${
                          isDarkMode
                            ? "border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                            : "border-slate-300 bg-white text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        } ${
                          formErrors.name.length > 0
                            ? "border-red-500 focus:ring-red-500"
                            : ""
                        }`}
                        placeholder="Your Name"
                        disabled={isSubmitting}
                      />
                      {formErrors.name.length > 0 && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.name[0]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className={`block text-sm font-medium mb-2 ${
                          isDarkMode ? "text-slate-300" : "text-slate-700"
                        }`}>
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e =>
                          handleInputChange("email", e.target.value)
                        }
                        className={`w-full px-4 py-3 border rounded-lg transition-all duration-300 ${
                          isDarkMode
                            ? "border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                            : "border-slate-300 bg-white text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        } ${
                          formErrors.name.length > 0
                            ? "border-red-500 focus:ring-red-500"
                            : ""
                        }`}
                        placeholder="your.email@example.com"
                        disabled={isSubmitting}
                      />
                      {formErrors.email.length > 0 && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.email[0]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className={`block text-sm font-medium mb-2 ${
                          isDarkMode ? "text-slate-300" : "text-slate-700"
                        }`}>
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={e =>
                          handleInputChange("message", e.target.value)
                        }
                        className={`w-full px-4 py-3 border rounded-lg transition-all duration-300 resize-none
                        ${
                          isDarkMode
                            ? "border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                            : "border-slate-300 bg-white text-slate-800 placeholder-slate-500 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        }
                        ${
                          formErrors.message.length > 0
                            ? "border-red-500 focus:ring-red-500"
                            : ""
                        }`}
                        placeholder="Tell me about your project..."
                        disabled={isSubmitting}
                      />
                      {formErrors.message.length > 0 && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.message[0]}
                        </p>
                      )}
                      <p
                        className={`text-xs mt-1 ${
                          isDarkMode ? "text-slate-400" : "text-slate-500"
                        }`}>
                        {formData.message.length}/1000 characters
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                        isDarkMode
                          ? "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
                          : "bg-gradient-to-r from-orange-600 to-rose-600 hover:from-orange-700 hover:to-rose-700"
                      }`}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`py-8 sm:py-12 ${
          isDarkMode ? "bg-slate-900" : "bg-slate-900"
        } text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div
              className={`font-bold text-xl sm:text-2xl mb-4 ${
                isDarkMode
                  ? "bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent"
                  : "bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent"
              }`}>
              Ankuj Pandey
            </div>
            <p className="text-slate-400 mb-6 text-sm sm:text-base">
              Full Stack Web Developer • Creating Digital Experiences
            </p>
            <div className="flex justify-center space-x-6 mb-6 sm:mb-8">
              {socialLinks.map(({ Icon, url }, index) => (
                <Link
                  key={index}
                  href={url}
                  target="_blank"
                  className="text-slate-400 hover:text-white transition-all duration-300 transform hover:scale-125 hover:-translate-y-1">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </Link>
              ))}
            </div>
            <Separator className="bg-slate-700 mb-4 sm:mb-6" />
            <p className="text-slate-400 text-xs sm:text-sm" suppressHydrationWarning>
              © {new Date().getFullYear()} Ankuj Pandey. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
