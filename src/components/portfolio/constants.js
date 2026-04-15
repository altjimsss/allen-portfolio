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
  { title: "Project Alpha", image: "/img 2.jpg", desc: "A creative exploration of form and function." },
  { title: "Project Beta", image: "/img 3.png", desc: "Redefining digital experiences through design." },
  { title: "Project Gamma", image: "/img 4.png", desc: "Where technology meets artistic vision." },
  { title: "Project Delta", image: "/img 2.jpg", desc: "Pushing boundaries of interactive media." },
  { title: "Project Epsilon", image: "/img 3.png", desc: "Crafting narratives through motion." },
  { title: "Project Zeta", image: "/img 4.png", desc: "Innovation through digital craft." },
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

export const MENU_PAGES = ["Projects", "Expertise", "Agency", "Contact"];
export const MENU_LOCATION = ["ALLEN", "9 quai Andre Lassagne", "69001 Lyon", "France"];
export const MENU_SOCIALS = ["Instagram", "Linkedin", "Twitter", "Facebook"];
export const MENU_TITLE = ["A", "L", "L", "E", "N"];

export const FEATURE_SECTIONS = [
  {
    className: "two",
    image: "/image-8.png",
    liveUrl: "https://mabini-tourism-dun.vercel.app/",
    languageStats: [
      { name: "JavaScript", percent: 48.2, color: "#f1e05a" },
      { name: "HTML", percent: 31.8, color: "#e34c26" },
      { name: "CSS", percent: 20.0, color: "#563d7c" },
    ],
    title: "Web Development",
    description: "Developed a fully responsive tourism web experience with structured content blocks, intuitive booking paths, and clear calls-to-action designed to guide users naturally through discovery and decision-making. The interface was optimized for readability and speed so visitors can quickly explore destinations, compare options, and access essential travel details with minimal friction. Additional UX refinements focused on predictable navigation behavior, stronger visual hierarchy, and mobile-first interaction patterns to improve engagement and reduce drop-off during key user flows.",
  },
  {
    className: "three",
    image: "/img 3.png",
    liveUrl: "https://online-food-ordering-system-lazy-la.vercel.app/",
    githubUrl: "https://github.com/altjimsss/Online-Food-Ordering-System--Lazy-Latte",
    githubLabel: "github.com/altjimsss/Online-Food-Ordering-System--Lazy-Latte",
    languageStats: [
      { name: "HTML", percent: 44.7, color: "#e34c26" },
      { name: "JavaScript", percent: 30.3, color: "#f1e05a" },
      { name: "CSS", percent: 25.0, color: "#563d7c" },
    ],
    title: "System Development",
    description: "A sleek and efficient On-Demand Food Ordering System (OFOS). This system streamlines the process of browsing menus, placing orders, and managing transactions for a seamless cafe experience.",
  },
  {
    className: "four",
    image: "/img 4.png",
    languageStats: [
      { name: "SQL", percent: 53.4, color: "#e38c00" },
      { name: "PLpgSQL", percent: 24.6, color: "#336790" },
      { name: "JavaScript", percent: 22.0, color: "#f1e05a" },
    ],
    title: "Database Solutions",
    description: "Designed a normalized database model for attractions, categories, bookings, and report-ready records to improve data integrity across the platform. This structure reduces duplication, strengthens consistency between modules, and enables faster, more reliable queries for analytics dashboards and daily administrative operations.",
  },
  {
    className: "five",
    image: "/img 3.png",
    languageStats: [
      { name: "Dockerfile", percent: 41.0, color: "#384d54" },
      { name: "Shell", percent: 34.0, color: "#89e051" },
      { name: "YAML", percent: 25.0, color: "#cb171e" },
    ],
    title: "Network & Infrastructure",
    description: "Configured deployment pipelines and environment settings with a focus on uptime, secure access controls, and dependable service performance. The infrastructure workflow was structured to keep development and production behavior consistent, reducing deployment risk while improving stability and operational confidence.",
  },
  {
    className: "six",
    image: "/img 2.jpg",
    languageStats: [
      { name: "CSS", percent: 52.0, color: "#563d7c" },
      { name: "JavaScript", percent: 28.0, color: "#f1e05a" },
      { name: "HTML", percent: 20.0, color: "#e34c26" },
    ],
    title: "UI / UX Design",
    description: "Refined visual hierarchy, typography, spacing, and interaction feedback to build a cleaner interface system that feels intentional and easy to navigate. Design decisions were guided by usability and clarity, resulting in a smoother end-to-end experience for both public users and internal administrators.",
  },
];
