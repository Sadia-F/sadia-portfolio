// ============================================================
// PERSONAL INFORMATION
// ============================================================
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const staticAsset = (path: string) => `${basePath}${path}`;

export const personalInfo = {
  name: "Sadia Ferdous",
  title: "Computer Science Student @ NYIT",
  headline: "Backend & AI Engineering | Python · Java · LLMs",
  email: "sadiaferdous003@gmail.com",
  phone: "(516) 800-9127",
  location: "New York",
  github: "https://github.com/Sadia-F",
  linkedin: "https://www.linkedin.com/in/sadiaaferdous",
  resume: staticAsset("/resume.pdf"),
  valueProposition: "I build technology that turns everyday friction into flow.",
  about: "I'm a CS student at NYIT, focused on AI and backend engineering. What I really enjoy is building things people actually use — like the app my badminton team runs every week, or the CMS that got my school paper off a $200/year Wix bill. These days I'm working mostly with Python, Flask, and the occasional LLM. Off the clock, I'm usually chasing sunsets with a camera.",
  professionalSummary: "Computer Science student at NYIT concentrating in AI with hands-on backend development experience building REST APIs and AI-integrated data pipelines. Seeking 2027 internships in backend and AI engineering.",
  photographyIntro: "Photography is my creative balance. It teaches me patience, perspective, and the art of noticing details — just like coding. I'm drawn to sunsets, light, and the stories that unfold in a single frame.",
  funFacts: [
    "I love photography — especially sunsets",
    "I'm always looking for problems to solve",
    "I believe in finding beauty in doing things I love",
    "Co-founded the NYIT Badminton Team and built a full-stack team management app",
    "Born in Bangladesh, raised on Long Island — cultural perspective shapes my approach to problem-solving"
  ],
  photo: "", // add "/images/headshot.jpg" to show a photo in the About section
  leetcode: "", // add your LeetCode profile URL here, e.g. "https://leetcode.com/u/yourusername"
};

// ============================================================
// CAREER NARRATIVE
// ============================================================
export const careerNarrative = {
  headline: "Backend & AI Engineering, powered by curiosity",
  body: "Software feels best when it solves something real — for me that's been an app my badminton club relies on weekly and a CMS that saved our paper $200/year. Lately I've been diving deeper into backend systems and AI tooling, and I'm always picking up something new.",
  seeking: ["Backend Engineering", "AI Engineering", "Software Engineering"],
  graduation: "May 2027",
};

// ============================================================
// VISUAL STATS
// ============================================================
export const stats = {
  projects: 8,
  leadershipRoles: "5+",
  technologies: "15+",
  studentsReached: "600+",
  githubRepos: 11
};

// ============================================================
// "NOW" SECTION
// ============================================================
export const now = {
  title: "Currently",
  items: [
    "Building AI-powered applications with Python and LLMs",
    "Backend/AI Engineer Intern at NutriScan — integrating Google Gemini Flash",
    "Maintaining the NYIT Badminton Team Manager web app (Flask + SQLite)",
    "Building my photography portfolio — one sunset at a time",
    "Actively seeking Summer 2027 internships"
  ]
};

// ============================================================
// EDUCATION
// ============================================================
export const education = [
  {
    school: "New York Institute of Technology",
    location: "Old Westbury, NY",
    degree: "Bachelor of Computer Science",
    concentration: "Artificial Intelligence",
    expectedGraduation: "May 2027",
    gpa: "3.91",
    honors: [
      "Dean's Honor List (Spring 2024 & Spring 2025)",
      "Presidential Honor List (Spring 2026)"
    ],
    certifications: [
      "NASPA Peer Educator (June 2024)",
      "Girls Who Code (August 2022)"
    ],
    activities: [
      "Vice President, Bengali Student Association",
      "Treasurer, Society of Women Engineers",
      "Peer Advisor",
      "Peer Health Educator",
      "Web Developer, Campus Slate",
      "Co-Founder, Badminton Team"
    ],
    coursework: [
      "Data Structures",
      "Design & Analysis of Algorithms",
      "Operating Systems",
      "Theory of Computation",
      "Computer Networks",
      "Database Management",
      "Programming for AI",
      "Artificial Intelligence I",
      "Intro to Software Engineering",
      "Programming Language Concepts",
      "Computer Programming I & II",
      "Discrete Structures",
      "Digital Logic Design",
      "Computer Organization & Architecture",
      "Calculus I & II",
      "Linear Algebra"
    ]
  }
];

// ============================================================
// EXPERIENCE
// ============================================================
export const experience = [
  {
    role: "Backend / AI Engineer Intern",
    company: "NutriScan",
    duration: "July 2026 - Present",
    isHighlighted: true,
    achievements: [
      "Designed and maintained backend infrastructure and AI-powered features for a health-tech application, delivering production code across APIs, data pipelines, and cloud infrastructure.",
      "Developed and deployed backend REST APIs supporting an AI-powered food recognition platform in a live staging and production environment using Python, MongoDB, and Google Gemini Flash, managing version control with Git.",
      "Enabled real-time health data synchronization across staging and production environments by integrating Apple HealthKit, Dexcom, and FreeStyle Libre third-party APIs."
    ],
    technologies: ["Python", "MongoDB", "Google Gemini", "REST APIs", "Cloud Infrastructure", "Data Pipelines", "CI/CD", "Git"]
  },
  {
    role: "Software Sales Intern",
    company: "IQVentory",
    duration: "July 2026 - Present",
    isHighlighted: true,
    achievements: [
      "Conducted outbound cold calls to 100+ prospects, introducing software solutions and IT services to potential business clients.",
      "Qualified 16+ business prospects and maintained lead pipeline through targeted outreach using proprietary CRM.",
      "Developed resilience, communication, and relationship-building skills through consistent high-volume outreach and prospect engagement.",
      "Participated in weekly team meetings to discuss sales strategies, review progress, and refine outreach approaches."
    ],
    technologies: ["CRM", "Cold Calling", "Lead Generation", "Client Outreach", "Pipeline Management", "Business Communication"]
  },
  {
    role: "Tech Coach",
    company: "New York Institute of Technology",
    duration: "July 2026",
    isHighlighted: true,
    achievements: [
      "Mentored 40 high school students across two intensive one-week programs, leading 3 teams per week through full project lifecycles from concept to final presentation, applying hands-on technical coaching in prototyping and hardware integration."
    ],
    technologies: ["Arduino", "3D Printing", "Soldering", "Circuit Debugging"]
  },
  {
    role: "Web Developer & Digital Content Manager",
    company: "The Campus Slate, NYIT",
    duration: "September 2024 - Present",
    isHighlighted: true,
    isFavorite: true,
    favoriteReason: "Built a custom Flask CMS replacing Wix, saving $200+ annually and giving the team full content control.",
    achievements: [
      "Built Flask web app with Supabase and Vercel, replacing Wix to save $200+ annually and give team full content control.",
      "Created password-protected admin dashboard, cutting publishing time from days to minutes by letting staff self-upload articles and PDFs."
    ],
    technologies: ["Python", "Flask", "Supabase", "PostgreSQL", "Vercel", "GitHub"]
  }
];

// ============================================================
// PROJECTS
// ============================================================
export const featuredProjectTitle = "2027 Personal Planner";

export const projects = [
  {
    title: "2027 Personal Planner",
    description: "Private full-stack productivity and lifestyle management application",
    problem: "Managing tasks, wellness, faith routines, and personal goals across separate apps made daily planning difficult.",
    solution: "Designed and built a responsive React dashboard connected to a Spring Boot REST API and MySQL. The locally hosted planner brings daily tracking, scheduling, and journaling into one private workspace.",
    metrics: [
      "Unified calendar, tasks, goals, and daily trackers",
      "Recurring reminders and historical progress views",
      "Owner authentication with session and CSRF protection"
    ],
    technologies: ["React", "JavaScript", "Java", "Spring Boot", "Spring Security", "JPA", "MySQL", "Docker", "Nginx"],
    image: "",
    github: "https://github.com/Sadia-F/2027-personal-planner",
    privateRepository: true,
    liveDemo: null,
    date: "",
    highlights: [
      "Designed customizable themes, quick-add forms, and editable history views",
      "Integrated browser-based food suggestions and USDA nutrition data",
      "Containerized services with Docker Compose and configured Nginx API routing"
    ]
  },
  {
    title: "forDalia",
    description: "Brand website for a New York event styling, gifting, and gathering studio",
    problem: "forDalia needed a memorable online home that could communicate its faith-centered event offerings and direct prospective clients to inquire on Instagram.",
    solution: "Built an editorial, mobile-responsive brand website that introduces offerings, tells the brand story, showcases gathering inspiration, and guides visitors toward an inquiry.",
    metrics: [
      "Four signature offerings presented clearly",
      "Direct Instagram inquiry flow for prospective clients",
      "Designed for New York events, gifting, and gatherings"
    ],
    technologies: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    image: "https://image.thum.io/get/width/1200/crop/675/https://sadia-f.github.io/fordalia__/",
    github: "https://github.com/Sadia-F/fordalia__",
    liveDemo: "https://sadia-f.github.io/fordalia__/",
    date: "September 2026",
    highlights: [
      "Created an editorial visual identity for a faith-centered event and gifting brand",
      "Designed responsive offerings, story, gallery, and inquiry sections",
      "Deployed automatically to GitHub Pages from the main branch"
    ]
  },
  {
    title: "Gedeon Construction Corp",
    description: "Lead-generation website for a Long Island residential renovation company",
    problem: "Gedeon Construction Corp needed a polished online presence to clearly present its renovation services and make it easy for homeowners to request an estimate.",
    solution: "Built a responsive marketing website that highlights services, project inspiration, service area, and direct phone and email estimate requests.",
    metrics: [
      "Six residential renovation services presented clearly",
      "Direct phone and email estimate requests",
      "Built for homeowners across Nassau County and Long Island"
    ],
    technologies: ["HTML", "CSS", "GitHub Pages"],
    image: "https://image.thum.io/get/width/1200/crop/675/https://sadia-f.github.io/gedeon-constuction-corp/",
    github: "https://github.com/Sadia-F/gedeon-constuction-corp",
    liveDemo: "https://sadia-f.github.io/gedeon-constuction-corp/",
    date: "September 2026",
    highlights: [
      "Designed a responsive single-page experience for residential renovation services",
      "Created clear calls to action for phone and email estimate requests",
      "Deployed automatically to GitHub Pages from the main branch"
    ]
  },
  {
    title: "NYIT Badminton Team Manager",
    description: "Full-stack team management web app with attendance, tournaments, and performance tracking",
    problem: "The NYIT Badminton Team needed a centralized platform to manage attendance, track player performance, organize tournaments, and coordinate team activities efficiently.",
    solution: "Built a comprehensive Flask web application with SQLite, PWA features, and real-time roster management. The app handles everything from daily check-ins to tournament brackets and weekly MVP voting.",
    metrics: [
      "12 team members managed with role-based access",
      "30 unit tests covering all features",
      "Tournament bracket auto-advancement system",
      "PWA with offline support and dark mode"
    ],
    technologies: ["Python", "Flask", "SQLite", "SQLAlchemy", "Jinja2", "Chart.js", "PWA"],
    image: "", // add "/images/projects/badminton.png" when you have a screenshot
    github: "https://github.com/Sadia-F/Badminton-webapp",
    liveDemo: "", // add your deployed URL here (e.g. Render/Railway), e.g. "https://badminton-webapp.onrender.com"
    date: "September 2024 - Present",
    highlights: [
      "Built full-stack Flask app with 15+ features including attendance, tournaments, performance ratings, and leaderboards",
      "Implemented real-time roster management with live on-court status tracking",
      "Created weekly MVP voting system and player performance radar charts",
      "Developed PWA with service worker for offline support and mobile experience"
    ]
  },
  {
    title: "Campus Slate CMS",
    description: "Custom CMS replacing Wix for student publication",
    problem: "The Campus Slate was paying $200+ annually for a Wix website that limited content control and made publishing slow and difficult.",
    solution: "Built a custom Flask web app with Supabase and Vercel, giving the team full content control.",
    metrics: [
      "Saved $200+ annually by replacing Wix",
      "Cut publishing time from days to minutes",
      "100% team adoption rate"
    ],
    technologies: ["Python", "Flask", "Supabase", "PostgreSQL", "Vercel"],
    image: "https://image.thum.io/get/width/1200/crop/675/https://the-campus-slate.vercel.app",
    github: "https://github.com/Sadia-F/The-Campus-Slate",
    liveDemo: "https://the-campus-slate.vercel.app",
    date: "September 2024 - Present",
    highlights: [
      "Built Flask web app with Supabase and Vercel, replacing Wix to save $200+ annually",
      "Created password-protected admin dashboard, cutting publishing time from days to minutes"
    ]
  },
  {
    title: "Restaurant Reservation System",
    description: "Reservation management system with 5 data structures",
    problem: "Restaurants struggled with booking conflicts, waitlist fairness, and slow customer lookup.",
    solution: "Solved real-world scheduling challenges including waitlist fairness, duplicate prevention, and fast phone lookup by implementing 5 data structures in Java.",
    metrics: [
      "5 data structures implemented",
      "Fast customer phone lookup in O(log n)",
      "Fair waitlist system with FIFO processing",
      "Rewards program with unique customer tracking"
    ],
    technologies: ["Java", "LinkedList", "TreeMap", "Queue", "HashSet", "BST"],
    image: "", // add "/images/projects/restaurant.png" when available
    github: "https://github.com/Sadia-F/Restaurant-Reservation-system",
    liveDemo: null,
    date: "December 2024",
    highlights: [
      "Solved real-world scheduling challenges including waitlist fairness, duplicate prevention, and fast phone lookup",
      "Implemented LinkedList, TreeMap, Queue, HashSet, and a custom Binary Search Tree in Java"
    ]
  },
  {
    title: "Online Store Management System",
    description: "Full-stack desktop application with three-tier role-based access control",
    problem: "Small businesses needed a simple, affordable way to manage inventory, users, orders, and coupons without expensive SaaS solutions.",
    solution: "Built a fully functional full-stack desktop application with three-tier role-based access control using Java, MySQL, Swing, and JDBC.",
    metrics: [
      "3 role tiers: Customer, Employee, Admin",
      "Manages inventory, accounts, orders, and coupons",
      "Role-based access control"
    ],
    technologies: ["Java", "MySQL", "Swing", "JDBC"],
    image: "", // add "/images/projects/online-store.png" when available
    github: "https://github.com/Sadia-F/OnlineStore",
    liveDemo: null,
    date: "May 2026",
    highlights: [
      "Built fully functional full-stack desktop application with three-tier role-based access control",
      "Manages inventory, user accounts, orders, and coupons using Java, MySQL, Swing, and JDBC"
    ]
  },
  {
    title: "Mishti & Mimi",
    description: "Full-stack website for a dessert business with ordering and email notifications",
    problem: "Mishti & Mimi needed an online presence that could present its desserts and capture customer order requests in one place.",
    solution: "Built a full-stack ordering experience with a FastAPI backend, PostgreSQL storage, and a React + TypeScript frontend. New order requests are saved and can trigger an email notification.",
    metrics: [
      "Order requests saved to PostgreSQL",
      "Email notification support for new orders",
      "Responsive React and TypeScript storefront"
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Vite"],
    image: "https://image.thum.io/get/width/1200/crop/675/https://sadia-f.github.io/mishti-website/",
    github: "https://github.com/Sadia-F/mishti-website",
    liveDemo: "https://sadia-f.github.io/mishti-website/",
    date: "September 2026",
    highlights: [
      "Built a FastAPI backend with asynchronous PostgreSQL access",
      "Created a React 19 and TypeScript storefront with Vite",
      "Designed order handling with optional email notifications"
    ]
  }
];

// ============================================================
// TECH STACK & SKILLS
// ============================================================

export const techStack = [
  { name: "Python", logo: staticAsset("/logos/python-svgrepo-com.svg"), level: 85 },
  { name: "Java", logo: staticAsset("/logos/java-4-svgrepo-com.svg"), level: 80 },
  { name: "TypeScript", logo: staticAsset("/logos/typescript-icon-svgrepo-com.svg"), level: 60 },
  { name: "SQL", logo: staticAsset("/logos/sql-database-generic-svgrepo-com.svg"), level: 75 },
  { name: "Flask", logo: staticAsset("/logos/flask-svgrepo-com.svg"), level: 75 },
  { name: "FastAPI", logo: staticAsset("/logos/fastapi-svgrepo-com.svg"), level: 60 },
  { name: "MongoDB", logo: staticAsset("/logos/mongodb-svgrepo-com.svg"), level: 70 },
  { name: "PostgreSQL", logo: staticAsset("/logos/postgresql-svgrepo-com.svg"), level: 65 },
  { name: "SQLite", logo: staticAsset("/logos/sql-database-generic-svgrepo-com.svg"), level: 70 },
  { name: "SQLAlchemy", logo: staticAsset("/logos/python-svgrepo-com.svg"), level: 65 },
  { name: "Git", logo: staticAsset("/logos/git-svgrepo-com.svg"), level: 85 },
  { name: "Docker", logo: staticAsset("/logos/docker-svgrepo-com.svg"), level: 50 },
  { name: "Vercel", logo: staticAsset("/logos/vercel-svgrepo-com.svg"), level: 70 },
  { name: "PWA", logo: staticAsset("/logos/python-svgrepo-com.svg"), level: 60 },
  { name: "Jinja2", logo: staticAsset("/logos/python-svgrepo-com.svg"), level: 70 },
];

export const skills = [
  "REST API Development",
  "API Integration",
  "Data Pipelines",
  "AI Pipeline Development",
  "Backend Development",
  "System Design",
  "Database Management",
  "Prompt Engineering",
  "Large Language Models (LLMs)",
  "Google Gemini",
  "Cloud Deployment",
  "Version Control (Git/GitHub)",
  "Project Coordination",
  "Team Collaboration",
  "Public Speaking",
  "Event Planning",
  "Peer Mentoring",
  "Leadership",
  "Problem Solving",
  "Critical Thinking",
  "Communication",
  "Adaptability",
  "Photography",
  "Writing & Editing",
  "Web Development",
  "Full-Stack Development",
  "PWA Development",
  "Team Management"
];

// ============================================================
// TESTIMONIALS (real, from named people)
// ============================================================
// Add real quotes here and they'll appear on the site.
// Structure:
//   {
//     quote: "Sadia built our CMS...",
//     name: "Jane Doe",
//     title: "Editor-in-Chief",
//     relationship: "The Campus Slate, NYIT"
//   }
export const testimonials: {
  quote: string;
  name: string;
  title: string;
  relationship: string;
}[] = [
  {
    quote: "This is a placeholder — replace with a real quote, e.g. from a Campus Slate editor, a professor, or a NutriScan teammate.",
    name: "Your Name Here",
    title: "Your Title Here",
    relationship: "Your Organization"
  }
];

// ============================================================
// LEADERSHIP
// ============================================================
export const leadership = [
  {
    role: "Vice President",
    organization: "Bengali Student Association, NYIT",
    duration: "September 2024 - Present",
    achievements: [
      "Revived a dormant organization by leading a 10-member executive board to execute 20+ cultural and academic events per semester, driving attendance to 50+ active members."
    ]
  },
  {
    role: "Treasurer",
    organization: "Society of Women Engineers, NYIT",
    duration: "January 2026 - Present",
    achievements: [
      "Delivered 5+ engineering career events on budget for a 40-member chapter by managing per-event budgets of $500 and overseeing expense tracking, procurement, and fund disbursement."
    ]
  },
  {
    role: "Co-Founder & Manager",
    organization: "Badminton Team, NYIT",
    duration: "September 2024 - Present",
    achievements: [
      "Built a full-stack Flask web application with attendance tracking, tournament brackets, and performance ratings, used by 12 active team members.",
      "Founded the club and managed operations, scheduling, and equipment procurement, maintaining consistent weekly practice engagement."
    ]
  },
  {
    role: "Peer Advisor",
    organization: "New York Institute of Technology",
    duration: "June 2024 - Present",
    achievements: [
      "Guided 15+ students weekly by providing personalized academic and registration support for successful course planning."
    ]
  },
  {
    role: "Peer Health Educator",
    organization: "Counseling & Wellness Office, NYIT",
    duration: "June 2024 - Present",
    achievements: [
      "Reached 600+ students across 20+ wellness workshops averaging 30+ attendees per session by facilitating peer health outreach after completing 12-hour NASPA-certified training."
    ]
  },
  {
    role: "Web Developer & Digital Content Manager",
    organization: "Campus Slate, NYIT",
    duration: "September 2024 - Present",
    achievements: [
      "Built a custom Flask CMS to replace Wix, saving $200+ annually and giving the team full content control."
    ]
  },
  {
    role: "Culture Club Founder & Key Club Lieutenant Governor",
    organization: "Island Trees High School",
    duration: "2021 - 2023",
    achievements: [
      "Founded and led the Culture Club to foster inclusion across diverse backgrounds through cultural events and initiatives.",
      "Served as Lieutenant Governor for Key Club, overseeing 12 schools and organizing community service events across Long Island."
    ]
  }
];

// ============================================================
// TIMELINE — Starts at First Coding Workshop, Merged High School Leadership
// ============================================================
export const timelineEvents = [
  {
    year: "2021",
    title: "First Coding Workshop",
    description: "Volunteered as a student teacher, facilitating beginner-level programming lessons for elementary, middle, and high school students. This sparked my love for teaching and technology."
  },
  {
    year: "2021",
    title: "High School Leadership",
    description: "Founded the Culture Club to foster inclusion across diverse backgrounds. Served as Lieutenant Governor for Key Club, overseeing 12 schools and organizing community service events across Long Island."
  },
  {
    year: "2021",
    title: "Started Photography",
    description: "Discovered my love for photography — especially sunsets. It became my creative balance and a way to see the world differently."
  },
  {
    year: "2022",
    title: "Girls Who Code",
    description: "Completed the Girls Who Code program, building foundational skills in programming and problem-solving while connecting with a community of women in tech."
  },
  {
    year: "2023",
    title: "Started at NYIT",
    description: "Began Computer Science degree with a concentration in Artificial Intelligence."
  },
  {
    year: "2024",
    title: "Academic Excellence",
    description: "Earned Dean's Honor List (Spring 2024 & Spring 2025)."
  },
  {
    year: "2024",
    title: "First Major Project",
    description: "Built Restaurant Reservation System using 5 different data structures in Java, implementing LinkedList, TreeMap, Queue, HashSet, and custom Binary Search Tree."
  },
  {
    year: "2024",
    title: "Campus Leadership & Badminton Team",
    description: "Web Developer for Campus Slate (Flask CMS, $200+ annual savings), VP of BSA, Peer Advisor, Peer Health Educator, and Co-Founder of the Badminton Team. Built full-stack team management web app with Flask and SQLite."
  },
  {
    year: "2026",
    title: "Treasurer, SWE",
    description: "Managing a $500/event budget and delivering 5+ engineering career events for 40+ members."
  },
  {
    year: "2026",
    title: "Zennabelle Sewell Heart Award",
    description: "Received the Zennabelle Sewell Heart Award for leadership, service, and meaningful campus contributions."
  },
  {
    year: "2026",
    title: "Backend / AI Engineer Intern, NutriScan",
    description: "Developed REST APIs, integrated Google Gemini Flash, Apple HealthKit, Dexcom, and FreeStyle Libre APIs for real-time health data sync."
  },
  {
    year: "2026",
    title: "Software Sales Intern, IQVentory",
    description: "Qualified 16+ business prospects and maintained lead pipeline through targeted outbound outreach using proprietary CRM."
  },
  {
    year: "2026",
    title: "Tech Coach, NYIT",
    description: "Mentored 40 high school students across two intensive one-week programs, teaching Arduino, 3D printing, soldering, and circuit debugging."
  },
  {
    year: "2026",
    title: "Badminton Team Manager Web App",
    description: "Built full-stack Flask application with 15+ features including attendance tracking, tournament brackets, performance ratings, and PWA support. 30 unit tests, 12 active users."
  },
  {
    year: "2027",
    title: "Graduation",
    description: "B.S. in Computer Science with AI concentration."
  }
];
// ============================================================
// AWARDS
// ============================================================
export const awards = [
  {
    title: "Presidential Honor List",
    organization: "New York Institute of Technology",
    year: "Spring 2026"
  },
  {
    title: "Zennabelle Sewell Heart Award",
    organization: "New York Institute of Technology",
    year: "2026"
  },
  {
    title: "Dean's Honor List",
    organization: "New York Institute of Technology",
    year: "Spring 2024 & Spring 2025"
  },
  {
    title: "Office of Student Engagement Award",
    organization: "New York Institute of Technology",
    year: "2026"
  },
  {
    title: "Girls Who Code Program Completion",
    organization: "Girls Who Code",
    year: "2022"
  }
];

// ============================================================
// PHOTOGRAPHY
// ============================================================
export const photography = {
  title: "Photography",
  intro: "Photography is my creative balance. It teaches me patience, perspective, and the art of noticing details — just like coding. I'm drawn to sunsets, light, and the stories that unfold in a single frame.",
  photos: [
    staticAsset("/images/2.jpeg"),
    staticAsset("/images/3.jpeg"),
    staticAsset("/images/4.jpeg"),
    staticAsset("/images/5.jpeg"),
    staticAsset("/images/6.jpeg"),
    staticAsset("/images/7.jpg")
  ]
};

// ============================================================
// CHATBOT DATA
// ============================================================
export const chatbotData = {
  welcomeMessage: "Hi, I'm Sadia's AI assistant. I know about her work, projects, skills, hobbies, and what she's like as a person. Ask me anything, and I'll point you to the right part of her portfolio to learn more.",
  suggestedQuestions: [
    "Who are you and what do you do?",
    "Where are you from?",
    "What internships have you done?",
    "Tell me about your internship at NutriScan",
    "What did you do at IQVentory?",
    "What was your role as a Tech Coach?",
    "What's the most rewarding project you've worked on?",
    "Tell me about the Badminton Team Manager web app",
    "What projects have you built?",
    "Tell me about Campus Slate CMS",
    "Tell me about the Online Store project",
    "Tell me about the Restaurant Reservation System",
    "Where do you go to school?",
    "What are you studying?",
    "What programming languages do you know?",
    "What frameworks do you use?",
    "What databases have you worked with?",
    "What are your strongest skills?",
    "What leadership roles have you had?",
    "What organizations are you part of?",
    "What's your role in the Bengali Student Association?",
    "What are your career goals?",
    "Do you want to work in AI?",
    "How can I contact you?",
    "Do you have a resume?",
    "Are you looking for internships?",
    "What kind of roles are you looking for?",
    "What's your approach to debugging?",
    "What's your approach to testing?",
    "What advice would you give to other CS students?"
  ],
  answers: {
    // ABOUT YOU
    who: {
      keywords: ["who are you", "what do you do", "introduce yourself", "tell me about yourself"],
      answer: "I'm Sadia Ferdous, a Computer Science student at NYIT with an AI concentration. I build backend systems and AI-powered tools that make everyday life easier. I'm passionate about solving real problems through code, leadership, and creativity. I've built 6 projects including a full-stack team management web app for the NYIT Badminton Team!"
    },
    from: {
      keywords: ["where are you from", "born", "location", "hometown"],
      answer: "I was born in Bangladesh and raised on Long Island, New York. I love the mix of cultures and perspectives it's given me — it's shaped how I approach problems and work with people from all backgrounds."
    },

    // EXPERIENCE
    internships: {
      keywords: ["internships", "intern", "what internships", "internship experience", "worked as"],
      answer: "I've had some amazing experiences. I'm currently a Backend/AI Engineer Intern at NutriScan working with Python, MongoDB, and Google Gemini Flash. I'm also a Software Sales Intern at IQVentory. I've worked as a Tech Coach at NYIT, mentoring 40 high school students. And I'm the Web Developer for The Campus Slate, where I built a Flask CMS. Scroll down to the Experience section to learn more about each role."
    },
    nutriclean: {
      keywords: ["nutriscan", "nutri scan", "backend ai engineer"],
      answer: "At NutriScan, I'm a Backend/AI Engineer Intern working on an AI-powered food recognition platform. I develop REST APIs using Python and MongoDB, integrate Google Gemini Flash, and sync real-time health data through Apple HealthKit, Dexcom, and FreeStyle Libre APIs. It's been incredible to see how AI can impact health and wellness."
    },
    iqventory: {
      keywords: ["iqventory", "iq ventory", "software sales"],
      answer: "At IQVentory, I work as a Software Sales Intern where I qualified 16+ business prospects and manage the lead pipeline through targeted outreach using their proprietary CRM. It's been a great experience learning the business side of software and how to communicate technical value to clients."
    },
    techcoach: {
      keywords: ["tech coach", "coach", "mentor", "maker academy"],
      answer: "I was a Tech Coach at NYIT's Summer Maker Academy, where I mentored 40 high school students across two intensive one-week programs. I led 3 teams per week through full project lifecycles — from concept to final presentation. I taught Arduino, 3D printing, soldering, and circuit debugging. It was rewarding to see students go from idea to working prototype in just a week!"
    },
    rewarding: {
      keywords: ["rewarding", "most rewarding", "best project", "favorite work"],
      answer: "The most rewarding project I've worked on is the NYIT Badminton Team Manager web app. I co-founded the Badminton Team and needed a way to manage attendance, track performance, and organize tournaments. I built a full-stack Flask application with SQLite that handles everything from daily check-ins to tournament brackets and weekly MVP voting. It's used by 12 team members and has 30 unit tests. It's amazing to see technology solving real team management problems!"
    },

    // PROJECTS
    projectList: {
      keywords: ["projects", "built", "made", "created", "developed", "portfolio projects"],
      answer: "I've built 6 main projects. My favorite is the NYIT Badminton Team Manager — a full-stack Flask app with 15+ features including attendance tracking, tournament brackets, performance ratings, and a PWA with offline support. I've also built Campus Slate CMS (saving $200+ annually), Restaurant Reservation System (5 data structures), Online Store Management System (Java), and mishti-website (Python). Check out the Projects section below to see all the details and GitHub links."
    },
    badminton: {
      keywords: ["badminton", "badminton webapp", "team manager", "team management"],
      answer: "The NYIT Badminton Team Manager is a full-featured team management web app I built for our badminton club. It includes attendance tracking, match brackets, tournaments, performance ratings, leaderboards, weekly MVP voting, a photo gallery, and live roster management. I built it with Flask, SQLite, and PWA features. It has 30 unit tests and is used by 12 team members. It's been incredible to see how technology can solve real team management challenges!"
    },
    campuseslate: {
      keywords: ["campus slate", "campus slate cms", "cms", "student publication"],
      answer: "Campus Slate CMS is my favorite project. The Campus Slate was paying $200+ annually for a Wix website that limited content control and made publishing slow. I built a custom Flask web app with Supabase and Vercel, replacing Wix entirely. I created a password-protected admin dashboard so staff can self-upload articles and PDFs. The result: $200+ annual savings and publishing time cut from days to minutes. I'm really proud of this one."
    },
    onlinestore: {
      keywords: ["online store", "store management", "inventory", "ecommerce"],
      answer: "Online Store Management System is a full-stack desktop application I built with Java, MySQL, Swing, and JDBC. It has three-tier role-based access control — Customer, Employee, and Admin — so different users have different permissions. It manages inventory, user accounts, orders, and coupons in real-time. I built it to help small businesses manage their operations without expensive SaaS solutions."
    },
    restaurant: {
      keywords: ["restaurant reservation", "reservation system", "booking", "waitlist"],
      answer: "Restaurant Reservation System is a Java application I built to solve real scheduling challenges. I implemented 5 different data structures: LinkedList, TreeMap, Queue, HashSet, and a custom Binary Search Tree. It handles waitlist fairness, prevents duplicate bookings, and enables fast customer phone lookup in O(log n) time. It was a great exercise in applying data structures to real-world problems."
    },

    // EDUCATION
    school: {
      keywords: ["where do you go", "school", "university", "college", "nyit"],
      answer: "I'm a Computer Science student at New York Institute of Technology (NYIT) with a concentration in Artificial Intelligence. I'm graduating in May 2027. I've made the Dean's Honor List (Spring 2024 & 2025) and the Presidential Honor List (Spring 2026). I'm also very active on campus — Vice President of BSA, Treasurer of SWE, Peer Advisor, and more. Scroll to the Education section for all the details!"
    },
    studying: {
      keywords: ["what are you studying", "major", "degree", "concentration", "ai", "artificial intelligence"],
      answer: "I'm pursuing a Bachelor's in Computer Science with a concentration in Artificial Intelligence. My coursework includes Data Structures, Algorithms, Operating Systems, Theory of Computation, Computer Networks, Database Management, AI, and Software Engineering. I love how AI is transforming every industry, and I want to be part of building that future."
    },

    // SKILLS
    languages: {
      keywords: ["programming languages", "languages", "what languages", "code in"],
      answer: "I work with Python, Java, TypeScript, HTML, CSS, and SQL. My strongest languages are Python and Java — I've built production-grade applications with both. I'm also actively improving my TypeScript and JavaScript skills as I build more web applications."
    },
    frameworks: {
      keywords: ["frameworks", "libraries", "what frameworks", "tools"],
      answer: "I use Flask and FastAPI for backend development in Python. I've also worked with REST APIs extensively, building and integrating them for various projects. I'm currently learning more about modern frontend frameworks like React and Next.js. I've also worked with SQLAlchemy for database management and PWA technologies for offline support."
    },
    databases: {
      keywords: ["databases", "db", "sql", "nosql", "what databases"],
      answer: "I've worked with MySQL, MongoDB, PostgreSQL, SQLite, and Supabase. MySQL and PostgreSQL for relational data, MongoDB for document-based storage, SQLite for lightweight applications, and Supabase for real-time applications. I've also used SQLAlchemy as an ORM. Each has its strengths, and I enjoy learning when to use which."
    },
    strongest: {
      keywords: ["strongest skills", "best at", "what are you good at", "strengths"],
      answer: "My strongest skills are backend development, REST API design, AI integration, and system design. I'm great at taking complex problems and breaking them down into manageable pieces. I've built full-stack applications with Flask, integrated AI tools like Google Gemini Flash, and designed database schemas for various projects. I also have strong communication and leadership skills from my campus involvement."
    },

    // LEADERSHIP
    leadership: {
      keywords: ["leadership roles", "leader", "lead", "president", "vice president", "treasurer"],
      answer: "I love leadership. I'm currently Treasurer of SWE, Vice President of BSA, and Co-Founder of the Badminton Team at NYIT. I'm also a Peer Advisor and Peer Health Educator. In high school, I was President of Key Club, Lieutenant Governor overseeing 12 schools, and Founder of the Culture Club. Check out the Leadership section to see all my roles."
    },
    organizations: {
      keywords: ["organizations", "clubs", "groups", "involved", "campus", "activities"],
      answer: "I'm involved in several organizations at NYIT: Vice President of the Bengali Student Association, Treasurer of the Society of Women Engineers, Co-Founder and Manager of the Badminton Team, a Peer Advisor, and a Peer Health Educator. I'm also the Web Developer for Campus Slate, our student publication. In high school, I was involved in Key Club, Culture Club, National Honor Society, and more."
    },
    bsa: {
      keywords: ["bsa", "bengali student association", "bengali", "vice president"],
      answer: "As Vice President of the Bengali Student Association, I lead a 10-member executive board to plan and execute 20+ cultural, social, and academic events per semester. I revived the organization from dormancy and now we have 50+ members actively participating. I manage logistics, food planning, and activity curation to create a vibrant community on campus."
    },

    // CAREER GOALS
    goals: {
      keywords: ["career goals", "future", "aspire", "plan", "dream job"],
      answer: "My goal is to become a backend or AI engineer building systems that make a real difference in people's lives. I'm particularly interested in how AI can improve healthcare, education, and everyday workflows. I'm looking for Summer 2027 internships to gain more experience and grow as an engineer. Long-term, I want to lead teams that build meaningful, impactful technology."
    },
    aiCareer: {
      keywords: ["work in ai", "ai career", "artificial intelligence", "do you want to work in ai"],
      answer: "Yes! I'm deeply interested in AI and its potential to solve real-world problems. I'm pursuing a concentration in AI and have hands-on experience with LLMs, prompt engineering, and Google Gemini through my work at NutriScan. I believe AI will transform every industry, and I want to be part of building that future — ethically and responsibly."
    },

    // CONTACT
    contact: {
      keywords: ["contact", "email", "reach", "message", "connect", "linkedin"],
      answer: "I'd love to connect. You can reach me at sadiaferdous003@gmail.com or connect with me on LinkedIn at linkedin.com/in/sadiaaferdous. You can also check out my code on GitHub at github.com/Sadia-F. Scroll to the bottom of the page for my Contact section with all my links."
    },
    resume: {
      keywords: ["resume", "cv", "download resume", "see resume"],
      answer: "Yes! You can download my resume by clicking the 'Resume' button in the hero section at the top of this page. It's a PDF with all my experience, projects, education, and skills. If you have any questions about it, feel free to ask!"
    },
    roles: {
      keywords: ["what roles", "what kind of roles", "job titles", "positions"],
      answer: "I'm looking for roles in backend engineering, AI engineering, and software engineering. I'm particularly interested in positions where I can work on AI-powered applications, build scalable systems, and solve real-world problems. I'm open to both startups and established companies. If you have a role in mind, let's chat!"
    },

    // TECHNICAL DEEP DIVE
    debugging: {
      keywords: ["debugging", "debug", "approach to debugging", "how do you debug"],
      answer: "I take a systematic approach to debugging: 1) Reproduce the bug consistently, 2) Read the error message carefully, 3) Use print statements or a debugger to trace the issue, 4) Isolate the problem area, 5) Fix and test thoroughly. I also believe in writing clean, readable code so bugs are easier to spot and prevent in the first place."
    },
    testing: {
      keywords: ["testing", "test", "approach to testing", "how do you test"],
      answer: "I believe testing is essential for building reliable software. I typically write unit tests for individual components, integration tests for how components work together, and end-to-end tests for user flows. I also practice test-driven development (TDD) when appropriate. Good testing gives you confidence to refactor and add new features without breaking existing functionality. My Badminton Team Manager has 30 unit tests covering all features!"
    },
    advice: {
      keywords: ["advice", "tips", "other cs students", "what advice", "recommend"],
      answer: "My advice to other CS students: 1) Build projects outside of class — that's where you really learn, 2) Get involved in campus organizations — leadership skills matter just as much as technical skills, 3) Don't be afraid to ask questions — everyone starts somewhere, 4) Find what you're passionate about and pursue it, 5) Network and connect with others — your network is your net worth. And most importantly, be kind to yourself — learning takes time!"
    },
    value: {
      keywords: ["hire you", "why you", "stand out", "what makes you", "what makes your", "value", "unique", "strengths and", "why should"],
      answer: "I bring a mix that's hard to find in one person: real shipped software plus leadership and people skills. I've built production Flask apps that organizations actually rely on — a team management app used by 12 badminton players and a CMS that saved my school paper $200+/year. I've also led a 10-person exec board and mentored 40 high school students. So I don't just write code — I understand the people and problems behind it, and I communicate well enough to sell and explain what I build."
    },
    academics: {
      keywords: ["gpa", "grade", "academic", "honor list", "dean's", "presidential", "how are your grades"],
      answer: "I keep a 3.91 GPA at NYIT. I've made the Dean's Honor List twice (Spring 2024 and Spring 2025) and the Presidential Honor List (Spring 2026). My coursework focuses on AI and systems — from Data Structures and Algorithms to Operating Systems, Computer Networks, Databases, and Artificial Intelligence."
    },
    certifications: {
      keywords: ["certification", "certificate", "certified", "naspa", "girls who code", "peer educator"],
      answer: "I hold a NASPA Peer Educator certification (June 2024) and completed Girls Who Code (August 2022). I've also been a Peer Advisor and Peer Health Educator at NYIT, which grew out of that interest in mentoring and building supportive communities."
    }
  }
};
