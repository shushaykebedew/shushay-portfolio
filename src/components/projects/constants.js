import sheqleeDashboard from "../../assets/sheqlee-dashboard.png";
import qrCodeScan from "../../assets/qr-code-scan.jpg";
import machaImg from "../../assets/macha.png";
import glitchImg from "../../assets/glitch.jpg";
import katechImg from "../../assets/katech.jpg";
import bellboy from "../../assets/bellboy.jpg";
import xCafe from "../../assets/x-cafe.jpg";
import AI_Powered_Fraud_Detection from "../../assets/AI_Powered_Fraud_Detection.jpg";
import era_img from "../../assets/era-img.jpg";
import blih_ops_img from "../../assets/blih-ops-img.jpg";
import ethionomistBanner from "../../assets/ethionomist-banner.jpg";

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "fullstack", label: "Full Stack" },
  { id: "ai", label: "AI / ML" },
];

export const projects = [
  {
    title: "Katech Driver Data Platform",
    category: "frontend",
    description:
      "Data management platform for collecting, validating, and processing driving videos and related metadata. Built to help AI and automotive companies access high-quality human–vehicle interaction datasets for machine learning, autonomous driving research, and analytics.",
    image: katechImg,
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "clsx",
      "next-intl",
      "date-fns",
      "Axios",
      "Zustand",
      "TanStack Table",
      "React Hook Form",
    ],
    demoUrl: "https://katech-local.vercel.app/",
  },
  {
    title: "Macha Taximeter Platform",
    category: "frontend",
    description:
      "Modern taxi fare calculation system with GPS tracking and dynamic pricing. Built with server-side rendering for optimal performance and real-time location updates.",
    image: machaImg,
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Geolocation API",
      "react-hook-form",
      "react-datepicker",
      "ck-editor",
    ],
    demoUrl: "https://macha-taximeter.vercel.app/",
  },
  {
    title: "Sheqlee Admin Dashboard",
    category: "frontend",
    description:
      "Admin platform for freelancer marketplace management. Includes user management, project tracking, payment processing, and analytics dashboard with real-time data synchronization.",
    image: sheqleeDashboard,
    tech: [
      "React",
      "CSS Module",
      "Node.js",
      "MongoDB",
      "REST API",
      "react-datetime",
      "quill",
    ],
    demoUrl: "https://sheqlee-admin-panel.vercel.app/",
  },
  {
    title: "Glitch Multilingual Platform",
    category: "frontend",
    description:
      "Internationalized web platform with English and Korean support. Features server-side rendering, dynamic content management, and optimized SEO performance.",
    image: glitchImg,
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "clsx",
      "next-intl",
      "nodemailer",
    ],
    demoUrl: "https://glitch-ui.vercel.app/",
  },
  {
    title: "Bellboy Delivery",
    category: "frontend",
    description:
      "Built delivery system with smooth, interactive animations that visually track each step of the delivery process—from request to pickup, transit, and drop-off—providing real-time status updates and a clear, engaging user experience.",
    image: bellboy,
    tech: ["Svelte", "SvelteKit", "TypeScript", "Tailwind CSS", "gsap", "clsx"],
    demoUrl: "https://bellboy-delivery.vercel.app/",
  },
  {
    title: "X Cafe",
    category: "fullstack",
    description:
      "Built an admin dashboard for a QR-based café ordering system with real-time order updates, menu management, and order tracking. Enabled customers to place orders via QR scan while staff manage and monitor incoming orders efficiently. Focused on real-time sync and streamlined café operations.",
    image: xCafe,
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Query",
      "date-fns",
      "framer-motion",
      "i18next",
      "recharts",
      "zustand",
    ],
    demoUrl: "https://x-cafe-system.vercel.app/",
  },
  {
    title: "Automated ID Verification System",
    category: "fullstack",
    description:
      "QR-based identity verification platform. Features secure user authentication, real-time verification status, and comprehensive admin dashboard.",
    image: qrCodeScan,
    tech: [
      "React",
      "CSS",
      "Bootstrap",
      "Node.js",
      "MySQL",
      "Axios",
      "html5-qrcode",
      "joi-browser",
      "sweetalert2",
    ],
    demoUrl: "",
    githubUrl: "https://github.com/shushaykebedew/automated-id-verification",
  },
  {
    title: "AI-Powered Fraud Detection",
    category: "ai",
    description:
      "Machine learning research project focused on detecting fraudulent transactions in Ethiopian banking and mobile payment data. Evaluated multiple classification models on more than 600,000 records and used explainability techniques to interpret model predictions. The work achieved 94.2% precision, 74.8% recall, 83.4% F1-score, and 0.98 ROC-AUC.",
    image: AI_Powered_Fraud_Detection,
    tech: [
      "Python",
      "Scikit-learn",
      "SVM",
      "Random Forest",
      "LightGBM",
      "XGBoost",
      "SHAP",
    ],
    demoUrl: "",
    githubUrl: "https://github.com/shushaykebedew/ai-powered-fraud-detection",
  },
  {
    title: "Ethionomist",
    category: "fullstack",
    description:
      "Economic intelligence platform focused on Ethiopia, bringing together economic news, research, structured data, and investment information. Built as a full-stack platform with a public website, administration dashboard, and API to support editorial publishing, economic data management, and investor-focused content.",
    image: ethionomistBanner,
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Nx / pnpm Monorepo",
      "Chapa",
      "Stripe",
      "Resend",
      "Cloudinary",
    ],
    demoUrl: "https://ethionomist.blihmarketing.com/",
  },
  {
    title: "Blih-Ops Talent & Skills",
    category: "fullstack",
    description:
      "A unified talent and skills platform that brings learning, verified talent discovery, employer subscriptions, and recruitment operations into one system. Built as a full-stack monorepo with a Next.js web application, Express REST API, shared TypeScript packages, and a PostgreSQL data layer.",
    image: blih_ops_img,
    technicalEvidence: [
      "Architecture: Next.js web app and Express REST API in a pnpm monorepo, backed by PostgreSQL and Prisma.",
      "Contribution: Full-stack implementation across the web application, API, shared TypeScript packages, and data layer.",
      "Engineering focus: Shared packages keep types and reusable logic consistent across the application and API.",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Express.js 5",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "BullMQ",
      "Tailwind CSS 4",
      "GSAP",
      "React Hook Form",
      "Zod",
      "OpenAPI / Swagger",
      "Cloudinary",
      "Resend",
      "Docker",
      "Render",
      "Vercel",
      "Nx / pnpm Monorepo",
      "Vitest / Jest",
      "Playwright",
    ],
    demoUrl: "https://hub.blihops.com/",
  },
  {
    title: "Ethio Real Estate Awards",
    category: "fullstack",
    description:
      "An awards platform built for Ethiopia’s real estate industry. Brings the public awards experience together with nominee registration, public voting, judge scoring, and event and gallery content. Role-based access supports the administration of the awards workflow.",
    image: era_img,
    technicalEvidence: [
      "Architecture: Next.js application with a Node.js backend and PostgreSQL data layer.",
      "Contribution: Public awards experience plus nominee registration, voting, judge scoring, and administration workflows.",
      "Engineering focus: Role-based access separates public participation from administrative operations.",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Express.js 5",
      "Node.js",
      "PostgreSQL",
      "Sequelize ORM",
      "JWT / bcrypt",
      "Joi",
      "Cloudinary",
      "Multer",
      "Nodemailer",
      "Swagger / OpenAPI",
      "Docker",
      "Render",
      "Vercel",
      "Vitest",
      "Playwright",
      "React Testing Library",
      "Role-Based Authentication",
    ],
    demoUrl: "https://ethio-real-estate-awards.vercel.app/",
  },
];
