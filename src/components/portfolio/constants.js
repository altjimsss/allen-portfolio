export const PEEK_AMOUNT = 87;
export const SLIDE_DURATION = 0.9;
export const SLIDE_EASE = "power3.inOut";

export const STAR_COLORS = [
  "#8e9487",
  "#f0c808",
  "#9381ff",
  "#bc4749",
  "#00bcd4",
  "#c2c1c2",
];

export const CLIP_PATH = {
  init: "inset(0% 0% 0% 0%)",
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
};

export const PROJECTS = [
  { title: "Municipality of Taal", slug: "taal", category: "TOURISM WEBSITE", year: "2025", image: "https://picsum.photos/seed/taal-tourism/1200/700" },
  { title: "J'wellz Realty", slug: "jewellz-realty", category: "REAL ESTATE WEBSITE", year: "2025", image: "https://picsum.photos/seed/jewellz-realty/1200/700" },
  { title: "Project Delta", slug: "project-delta", category: "CREATIVE DIRECTION", year: "2024", image: "https://picsum.photos/seed/project-delta/1200/700" },
  { title: "Project Epsilon", slug: "project-epsilon", category: "MOTION DESIGN", year: "2024", image: "https://picsum.photos/seed/project-epsilon/1200/700" },
  { title: "Project Zeta", slug: "project-zeta", category: "DIGITAL CRAFT", year: "2024", image: "https://picsum.photos/seed/project-zeta/1200/700" },
];

export const SERVICES = [
  { number: "00", title: "Visual Identity, Graphic Charter" },
  { number: "01", title: "Creation of Customized Website" },
  { number: "02", title: "Art Direction, Webdesign, UX & UI" },
  { number: "03", title: "Shopify E-commerce Platform" },
];

export const STATS = [
  { value: "05+", label: "Years\nExperience" },
  { value: "48", label: "Projects\nCompleted" },
  { value: "32", label: "Happy\nClients" },
  { value: "12", label: "Awards\nEarned" },
];

export const SKILLS = [
  "UI/UX Design",
  "Creative Development",
  "Motion Design",
  "Brand Strategy",
  "Art Direction",
  "Prototyping",
];

export const TIMELINE_EVENTS = [
  {
    year: "2026",
    type: "Training",
    title: "Advanced React and Next.js Workshop",
    details: "Completed an intensive front-end architecture and performance training.",
    image: "/img 2.jpg",
  },
  {
    year: "2025",
    type: "Event",
    title: "Hackathon Participant",
    details: "Built a rapid prototype web app with a multidisciplinary team.",
    image: "/img 3.png",
  },
  {
    year: "2024",
    type: "Milestone",
    title: "Portfolio Launch",
    details: "Published a personal portfolio highlighting web, system, and design projects.",
    image: "/img 4.png",
  },
  {
    year: "2023",
    type: "Training",
    title: "UI/UX Design Certification",
    details: "Studied user research, wireframing, and interface systems for product design.",
    image: "/img 2.jpg",
  },
  {
    year: "2022",
    type: "Event",
    title: "Tech Community Speaker",
    details: "Shared practical lessons about building maintainable web applications.",
    image: "/img 3.png",
  },
];

export const MENU_PAGES = ["Home", "Projects", "Expertise", "Agency", "Contact"];
export const MENU_LOCATION = ["ALLEN", "9 quai Andre Lassagne", "69001 Lyon", "France"];
export const MENU_SOCIALS = ["Instagram", "Linkedin", "Twitter", "Facebook"];
export const MENU_TITLE = ["A", "L", "L", "E", "N"];

export const FEATURE_SECTIONS = [
  {
    className: "two",
    image: "https://www.beautyofthephilippines.com/wp-content/uploads/2007/04/Taal-Basilica-Batangas-2007-04-06-2007-04-06-DSC04394-marianosayno-0-768x576.jpg",
    liveUrl: "https://taal-pink.vercel.app/",
    // Add screenshot paths here to replace the placeholder:
    // slides: ["/taal/01-home.png", "/taal/02-attractions.png"],
    githubUrl: "https://github.com/altjimsss/taal",
    githubLabel: "github.com/altjimsss/taal",
    year: "2025",
    category: "TOURISM WEBSITE / PROTOTYPE",
    role: "FRONTEND DEVELOPER & DESIGNER",
    languageStats: [
      { name: "JavaScript", percent: 48.2, color: "#f1e05a" },
      { name: "HTML", percent: 31.8, color: "#e34c26" },
      { name: "CSS", percent: 20.0, color: "#563d7c" },
    ],
    title: "Municipality of Taal",
    description: "Designed a tourism website for the Municipality of Taal as a prototype design for our client at Conexus. A completely front-end showcase capturing the culture, heritage, and attractions of Taal with responsive interactive layouts.",
  },
  {
    className: "three",
    image: "https://www.mymodernhome.com/media/images/My_Modern_Home_Plan.2e16d0ba.fill-1920x1080.format-webp_Ip6STla.webp",
    liveUrl: "https://jewellz-realty.vercel.app/",
    // Add screenshot paths here to replace the placeholder:
    // slides: ["/jewellz-realty/01-home.png", "/jewellz-realty/02-listings.png"],
    githubUrl: "https://github.com/altjimsss/jewellz-realty",
    githubLabel: "github.com/altjimsss/jewellz-realty",
    year: "2025",
    category: "REAL ESTATE WEBSITE / CLIENT",
    role: "FULL-STACK DEVELOPER",
    languageStats: [
      { name: "PHP", percent: 42.5, color: "#4f5d95" },
      { name: "JavaScript", percent: 31.0, color: "#f1e05a" },
      { name: "CSS", percent: 26.5, color: "#563d7c" },
    ],
    title: "J'wellz Realty",
    description: "Built a full-stack corporate website for J'wellz Realty Marketing and Development Corporation. Features property listings, inquiry forms, and an admin dashboard — delivering a professional digital presence for a growing real estate firm.",
  },
  {
    className: "four",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/30/Municipal_Hall_of_San_Pascual%2C_Batangas.jpg",
    githubUrl: "https://github.com/Alvin-progg/anomaly-tracker",
    githubLabel: "github.com/Alvin-progg/anomaly-tracker",
    year: "2025",
    category: "SYSTEM PROJECT / CLIENT",
    role: "PROJECT LEAD & QA ENGINEER",
    slides: [
      "/anomaly-tracker/11-login.jpg",
      "/anomaly-tracker/07-dashboard.png",
      "/anomaly-tracker/08-ai-alerts.png",
      "/anomaly-tracker/13-budget-monitoring.png",
      "/anomaly-tracker/12-raao-records.jpg",
      "/anomaly-tracker/09-document-creation.png",
      "/anomaly-tracker/04-audit-log.png",
      "/anomaly-tracker/14-archives.jpg",
      "/anomaly-tracker/10-report-generation.png",
      "/anomaly-tracker/01-user-accounts.png",
      "/anomaly-tracker/02-role-permission.png",
      "/anomaly-tracker/03-system-config.png",
      "/anomaly-tracker/05-security.png",
      "/anomaly-tracker/06-backup.png",
      "/anomaly-tracker/15-fund-monitoring.png",
    ],
    languageStats: [
      { name: "JavaScript", percent: 48.0, color: "#f1e05a" },
      { name: "PHP", percent: 34.0, color: "#4f5d95" },
      { name: "CSS", percent: 18.0, color: "#563d7c" },
    ],
    title: "Anomaly Tracker",
    description: "Led and QA-tested an anomaly detection system for the Budget Office of the Municipality of San Pascual, Batangas — a Conexus client project. Flags irregular budget entries and spending patterns to support audit-readiness and financial data integrity.",
  },
];
