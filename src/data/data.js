// Single source of truth for portfolio content (synced with the resume PDF).

const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export const profile = {
  name: "Paramjeet Singh Rathore",
  shortName: "Paramjeet Singh",
  initials: "PS",
  role: "Full Stack Developer",
  yearsExperience: "4+",
  location: "India",
  email: "paramjeetsingh7023@gmail.com",
  phone: "+91 84418 61883",
  phoneHref: "tel:+918441861883",
  resume: "/assets/Paramjeet_Resume.pdf",
  photo: "/assets/Dp.jpg",
  summary:
    "Full Stack Developer with 4+ years of experience building production-grade SaaS platforms, voice AI systems, and eCommerce applications using React.js, Node.js, Next.js, and AWS. Proven track record integrating AI APIs (OpenAI, Deepgram, ElevenLabs) and designing scalable multi-tenant architectures.",
  about: [
    "I build production-grade web products end to end: from responsive, accessible interfaces in React, Next.js and Vue, to scalable Node.js and Laravel backends deployed on AWS.",
    "Most of my work sits where product meets infrastructure: multi-tenant SaaS architecture, event-driven services, search with Elasticsearch, and AI integrations with OpenAI, Deepgram and ElevenLabs.",
    "I came to software from a Mechanical Engineering degree. That background still shapes how I work: break the system down, measure, then build something that holds up under load.",
  ],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Param952928", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/paramjeet-singh-rathore-b05576183/",
    icon: "linkedin",
  },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
];

export const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/skill", label: "Skills" },
  { path: "/project", label: "Projects" },
  { path: "/resume", label: "Resume" },
  { path: "/contact", label: "Contact" },
];

export const stats = [
  { value: "4+", label: "Years building for the web" },
  { value: "7+", label: "Production products shipped" },
  { value: "10+", label: "Third-party & AI APIs integrated" },
  { value: "3", label: "Companies, from associate to senior" },
];

export const services = [
  {
    title: "Frontend engineering",
    icon: "layout",
    text: "Fast, responsive interfaces in React, Next.js and Vue with TypeScript, Redux and Tailwind CSS.",
  },
  {
    title: "Backend & APIs",
    icon: "server",
    text: "REST and GraphQL services in Node.js, Express and Laravel, designed for multi-tenant scale.",
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    text: "AWS deployments on EC2, Lambda, S3, RDS, Cognito and API Gateway, plus Docker and CI/CD pipelines.",
  },
  {
    title: "AI integrations",
    icon: "sparkles",
    text: "Voice and language features powered by OpenAI, Deepgram, ElevenLabs, Twilio and Meta APIs.",
  },
];

export const experience = [
  {
    company: "Gohil Infotech Pvt. Ltd.",
    role: "Senior Software Engineer",
    period: "Jan 2026 – Jul 2026",
    location: "Ahmedabad",
    points: [
      "Integrated Meta Business APIs (WhatsApp, Messenger) into a SaaS platform, automating communication workflows across client accounts.",
      "Led system design for multi-tenant SaaS modules: microservices, event-driven workflows, schemas, API contracts and caching.",
      "Collaborated with cross-functional teams to architect scalable backend services, improving reliability for enterprise clients.",
      "Used AI developer tools (Cursor, Windsurf, ChatGPT) to speed up delivery and shorten code review cycles.",
    ],
  },
  {
    company: "AddWeb Solution",
    role: "Software Engineer",
    period: "Sep 2023 – Jan 2026",
    location: "Ahmedabad",
    points: [
      "Built responsive frontends with React, Next.js, Vue, TypeScript and Tailwind across 5+ client products.",
      "Integrated Mailgun, Twilio, Deepgram, ElevenLabs and OpenAI to power AI-driven automation features.",
      "Deployed scalable apps on AWS (EC2, Lambda, S3) with high availability for concurrent multi-tenant users.",
      "Implemented Elasticsearch-based search and filtering, significantly improving data retrieval performance.",
      "Delivered features in Agile/Scrum: sprint planning, code reviews, Git workflows and Postman API testing.",
    ],
  },
  {
    company: "Risposta",
    role: "Associate Software Engineer",
    period: "Jun 2022 – Jul 2023",
    location: "Hyderabad",
    points: [
      "Developed dynamic React interfaces across the full lifecycle of multiple client projects.",
      "Built and consumed REST APIs, and developed scalable Node.js backend services using MVC architecture.",
      "Followed Agile practices across all SDLC phases, from requirement analysis to maintenance.",
      "Mentored junior colleagues through code reviews and technical guidance.",
    ],
  },
];

export const education = {
  school: "Rustamji Institute of Technology",
  degree: "B.Tech, Mechanical Engineering",
  year: "2022",
  note: "CGPA 8.1 · Self-transitioned to full stack development",
};

export const skillGroups = [
  {
    title: "Frontend",
    icon: "layout",
    items: [
      { name: "React", img: "/assets/react.svg" },
      { name: "Next.js", img: devicon("nextjs/nextjs-original.svg"), invert: true },
      { name: "Vue.js", img: devicon("vuejs/vuejs-original.svg") },
      { name: "TypeScript", img: devicon("typescript/typescript-original.svg") },
      { name: "JavaScript", img: "/assets/javascript.svg" },
      { name: "Redux", img: "/assets/redux.svg" },
      { name: "Tailwind CSS", img: devicon("tailwindcss/tailwindcss-original.svg") },
      { name: "Material UI", img: devicon("materialui/materialui-original.svg") },
      { name: "HTML5", img: "/assets/html5.svg" },
      { name: "CSS3", img: "/assets/css3.svg" },
    ],
  },
  {
    title: "Backend",
    icon: "server",
    items: [
      { name: "Node.js", img: "/assets/node-js.svg" },
      { name: "Express", img: devicon("express/express-original.svg"), invert: true },
      { name: "Laravel", img: devicon("laravel/laravel-original.svg") },
      { name: "PHP", img: devicon("php/php-original.svg") },
      { name: "GraphQL", img: devicon("graphql/graphql-plain.svg") },
      { name: "REST APIs" },
      { name: "MVC" },
      { name: "MERN Stack" },
      { name: "Microservices" },
      { name: "Elasticsearch", img: devicon("elasticsearch/elasticsearch-original.svg") },
    ],
  },
  {
    title: "Databases",
    icon: "database",
    items: [
      { name: "MySQL", img: "/assets/mysql.svg" },
      { name: "PostgreSQL", img: devicon("postgresql/postgresql-original.svg") },
      { name: "MongoDB", img: "/assets/mongodb.svg" },
      { name: "Redis", img: devicon("redis/redis-original.svg") },
      { name: "DynamoDB (Single-Table)", img: devicon("dynamodb/dynamodb-original.svg") },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    items: [
      { name: "AWS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", invert: true },
      { name: "EC2 · Lambda · S3" },
      { name: "Cognito · RDS" },
      { name: "API Gateway · CloudWatch" },
      { name: "Docker", img: devicon("docker/docker-original.svg") },
      { name: "CI/CD" },
      { name: "Serverless" },
      { name: "Git", img: devicon("git/git-original.svg") },
      { name: "Postman", img: devicon("postman/postman-original.svg") },
    ],
  },
  {
    title: "AI & Integrations",
    icon: "sparkles",
    items: [
      { name: "Generative AI" },
      { name: "OpenAI API" },
      { name: "LLMs" },
      { name: "Prompt Engineering" },
      { name: "Deepgram" },
      { name: "ElevenLabs" },
      { name: "Twilio" },
      { name: "Mailgun" },
      { name: "Meta APIs" },
      { name: "Stripe" },
      { name: "Razorpay" },
    ],
  },
  {
    title: "AI Developer Tools",
    icon: "sparkles",
    items: [
      { name: "Claude AI" },
      { name: "Cursor" },
      { name: "Antigravity" },
      { name: "Windsurf" },
      { name: "ChatGPT" },
    ],
  },
  {
    title: "Practices",
    icon: "compass",
    items: [
      { name: "System Design" },
      { name: "Event-Driven Architecture" },
      { name: "Multi-tenant SaaS" },
      { name: "Distributed Systems" },
      { name: "Data Structures & Algorithms" },
      { name: "OOP" },
      { name: "Complexity Analysis" },
      { name: "Agile / Scrum" },
    ],
  },
];

// Short list used for the scrolling tech strip on the home page.
export const coreStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "Laravel",
  "Vue.js",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "AWS",
  "Docker",
  "GraphQL",
  "Tailwind CSS",
  "Elasticsearch",
  "OpenAI",
];

export const projects = [
  {
    slug: "zodeck",
    title: "Zodeck",
    tagline: "Multi-tenant HRMS SaaS",
    category: "SaaS",
    desc: "A multi-tenant HR platform that serves many organizations with secure data isolation: employees, roles, payroll, attendance and leave in one place.",
    highlights: [
      "Role-based access control across tenants",
      "Razorpay subscription billing",
      "High-concurrency REST APIs",
      "Responsive Next.js UI for HR teams",
    ],
    tech: ["Next.js", "Node.js", "AWS", "REST APIs", "Razorpay"],
    url: "",
    featured: true,
    accent: ["#4f46e5", "#0ea5e9"],
  },
  {
    slug: "voxabot",
    title: "Voxabot",
    tagline: "Voice AI platform",
    category: "AI",
    desc: "Text-to-speech and speech-to-text SaaS built on Google, Azure, AWS, ElevenLabs and Deepgram, with multilingual subtitles and transcripts generated from uploaded video.",
    highlights: [
      "Real-time audio processing",
      "Team workspaces and usage-based plans",
      "Laravel backend orchestrating 5+ AI providers",
    ],
    tech: ["Laravel", "PHP", "Google APIs", "AWS", "Azure", "ElevenLabs", "Deepgram", "Twilio"],
    url: "https://voxabot.com",
    featured: true,
    accent: ["#7c3aed", "#c026d3"],
  },
  {
    slug: "hanooot",
    title: "Hanooot",
    tagline: "eCommerce platform",
    category: "eCommerce",
    desc: "A scalable store for individual and bulk purchases, with a web storefront, admin dashboard and mobile interface for orders and inventory.",
    highlights: [
      "Elasticsearch product search",
      "Stripe payments & Firebase Auth",
      "Admin dashboard for inventory",
    ],
    tech: ["Next.js", "EJS", "Node.js", "Express", "Elasticsearch", "Firebase Auth", "Stripe", "AWS"],
    url: "https://hanooot.com",
    featured: true,
    accent: ["#0284c7", "#06b6d4"],
  },
  {
    slug: "pilotcity",
    title: "PilotCity",
    tagline: "EdTech platform",
    category: "EdTech",
    desc: "Students join programs, work through content and submit answers as text, images or video, while organizations create programs and track participation.",
    highlights: [
      "Role-based access for students & orgs",
      "Video and media submissions",
      "MongoDB schema for scalable content storage",
      "Deployed on AWS for many institutions",
    ],
    tech: ["Vue.js", "Node.js", "Express", "MongoDB", "AWS", "Twilio"],
    url: "https://pilotcity.com",
    accent: ["#0d9488", "#22c55e"],
  },
  {
    slug: "taskflow-pro",
    title: "TaskFlow Pro",
    tagline: "Project management",
    category: "SaaS",
    desc: "A collaborative workspace where teams create, assign and track tasks, with live dashboards for progress, deadlines and SLA compliance.",
    highlights: [
      "GraphQL APIs with real-time updates",
      "Comments, attachments and activity history",
      "Productivity dashboards for admins",
    ],
    tech: ["React", "GraphQL", "Node.js", "MongoDB", "AWS"],
    url: "",
    accent: ["#2563eb", "#7c3aed"],
  },
  {
    slug: "data-integrator",
    title: "Data Integrator",
    tagline: "Data integration SaaS",
    category: "SaaS",
    desc: "Combine multiple data files and run column-level transformations, automating processing workflows that used to be manual.",
    highlights: ["Multi-file merging", "Column-level transformations", "Automated pipelines"],
    tech: ["React", "Node.js", "Express", "MySQL", "AWS"],
    url: "",
    accent: ["#1e293b", "#4f46e5"],
  },
  {
    slug: "agroconnect",
    title: "AgroConnect",
    tagline: "AgriTech platform",
    category: "AgriTech",
    desc: "Farmers and dealers manage accounts, sales, purchases and acreage records, with predictive analytics surfacing future trends.",
    highlights: [
      "Predictive trend insights",
      "Mailgun & Twilio alerts",
      "Admin recommendations module",
    ],
    tech: ["Laravel", "PHP", "Tailwind CSS", "Mailgun", "Twilio"],
    url: "",
    accent: ["#059669", "#65a30d"],
  },
];
