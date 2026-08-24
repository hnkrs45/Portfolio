export const PERSONAL_INFO = {
  name: "HAQUENAWAZ KHAN",
  role: "Software Developer | Java Full Stack & MERN",
  tagline: "Master of Computer Applications student & LeetCode Knight (1000+ DSA problems solved, 1906 rating). Specialized in Java, Spring Boot, React, and MERN full-stack development.",
  bio: "Master of Computer Applications (MCA) student with strong fundamentals in Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), and Relational/NoSQL Database Management. LeetCode Knight with 1000+ problems solved and a contest rating of 1906, reflecting solid logical reasoning and problem-solving ability. Hands-on full-stack development experience across Java/Spring Boot, React, and the MERN stack, building REST APIs and applying secure JWT-based authentication.",
  email: "haquenawazkhan007@gmail.com",
  location: "Delhi NCR, India",
  status: "Available for Software Developer Roles",
  resumeUrl: "#",
  socials: {
    github: "https://github.com/hnkrs45",
    linkedin: "https://www.linkedin.com/in/hnkrs45",
    leetcode: "https://leetcode.com/u/haquenawaz",
    email: "mailto:haquenawazkhan007@gmail.com"
  },
  stats: [
    { label: "LeetCode Rating", value: "1906" },
    { label: "DSA Solved", value: "1000+" },
    { label: "MCA CGPA", value: "8.62" },
    { label: "IIT Madras Finals", value: "Shaastra" }
  ]
};

export const TECH_BADGES = [
  { name: "Java", icon: "Code", color: "#f89820" },
  { name: "Spring Boot", icon: "Server", color: "#6db33f" },
  { name: "React 19", icon: "Atom", color: "#61DAFB" },
  { name: "Node.js & Express", icon: "Server", color: "#339933" },
  { name: "MongoDB", icon: "Database", color: "#47A248" },
  { name: "MySQL", icon: "Database", color: "#4479A1" },
  { name: "Docker", icon: "Box", color: "#2496ED" },
  { name: "Python & C++", icon: "FileCode", color: "#3776AB" }
];

export const SKILL_CATEGORIES = [
  {
    category: "Core CS & Languages",
    icon: "Code2",
    skills: [
      { name: "Java (JDK 17/21)", level: 95 },
      { name: "Data Structures & Algorithms (DSA)", level: 96 },
      { name: "Object-Oriented Programming (OOP)", level: 95 },
      { name: "Database Management (DBMS / SQL)", level: 92 },
      { name: "Python / C / C++", level: 88 },
      { name: "JavaScript (ES6+) / HTML / CSS", level: 92 }
    ]
  },
  {
    category: "Frameworks & Libraries",
    icon: "Server",
    skills: [
      { name: "Spring & Spring Boot 3.x", level: 92 },
      { name: "Spring Security (JWT) & Data JPA", level: 90 },
      { name: "React 19 (Vite + Bootstrap / CSS)", level: 94 },
      { name: "Node.js & Express.js (MERN)", level: 90 },
      { name: "JUnit5 & JDBC", level: 85 },
      { name: "Pandas, NumPy, Matplotlib", level: 82 }
    ]
  },
  {
    category: "Databases & DevOps Tools",
    icon: "Wrench",
    skills: [
      { name: "MySQL & Relational Databases", level: 92 },
      { name: "MongoDB (NoSQL Document DB)", level: 90 },
      { name: "Docker & Containerization", level: 85 },
      { name: "Swagger / OpenAPI 3.0", level: 88 },
      { name: "Git, GitHub & Linux CLI", level: 94 },
      { name: "RESTful APIs & Stateless Auth", level: 95 }
    ]
  }
];

export const PROJECTS = [
  {
    id: "lakeside-hotel",
    title: "Lakeside Hotel Management System",
    category: "Java Full Stack",
    description: "Enterprise-grade full-stack hotel management platform with Spring Boot REST API, React 19 single-page frontend, role-based access control, real-time room availability engine, and Docker containerization.",
    longDescription: "Built an enterprise-grade, production-ready full-stack hotel management application featuring a Spring Boot REST API backend and a React 19 single-page application frontend. Designed using clean OOP principles across service and repository layers, with full JWT stateless authentication, role-based authorization, live search engine for room availability, and executive revenue/occupancy analytics dashboards.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    tags: ["Spring Boot 3.4", "Java 17", "Spring Security (JWT)", "MySQL", "React 19", "Docker", "Swagger UI"],
    stars: 88,
    forks: 18,
    demoUrl: "https://github.com/hnkrs45/lakeside-hotel",
    githubUrl: "https://github.com/hnkrs45/lakeside-hotel",
    highlights: [
      "Built production-ready REST APIs using Spring Boot 3.4.2 & Java 17 paired with a React 19 SPA frontend.",
      "Implemented role-based access control (ROLE_USER, ROLE_ADMIN) with stateless JWT authentication and BCrypt password hashing across 13+ REST endpoints.",
      "Developed a real-time room availability search engine filtering by check-in/out date and room type.",
      "Designed an executive analytics dashboard surfacing live metrics: total rooms, reservations, gross revenue, occupancy percentage, and registered users.",
      "Documented all APIs with OpenAPI 3.0 / Swagger UI and containerized full stack (Spring Boot + MySQL) with Docker Compose."
    ]
  },
  {
    id: "apnabazaar-grocery",
    title: "ApnaBazaar — Farm-to-Consumer Grocery Platform",
    category: "MERN Stack",
    description: "Collaborative e-commerce platform connecting farmers directly with consumers for fresh groceries, featuring storefront, admin panel, and MERN backend deployed on Vercel.",
    longDescription: "ApnaBazaar eliminates intermediaries by connecting local farmers directly with consumers for fresh organic grocery distribution. Built using the MERN stack (MongoDB, Express.js, React, Node.js) across three modular layers: customer-facing storefront, administrator inventory dashboard, and scalable REST API backend.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Vercel", "MERN Stack"],
    stars: 76,
    forks: 14,
    demoUrl: "https://github.com/hnkrs45",
    githubUrl: "https://github.com/hnkrs45",
    highlights: [
      "Collaborated in a team to build an e-commerce platform connecting farmers directly with consumers for fresh groceries, deployed live on Vercel.",
      "Developed application across three modules — customer-facing storefront, admin panel, and backend API — using MERN stack with MongoDB NoSQL database.",
      "Shared ownership of frontend and backend features, contributing to product listing, cart/checkout flows, and admin-side inventory management."
    ]
  }
];

export const EDUCATION = [
  {
    period: "2025 – 2027",
    institution: "Centre for Development of Advanced Computing (C-DAC), Noida, India",
    degree: "Master of Computer Applications (MCA)",
    score: "CGPA: 8.62",
    details: "Affiliated to Guru Gobind Singh Indraprastha University (GGSIPU), New Delhi."
  },
  {
    period: "2022 – 2025",
    institution: "Lalit Narayan Tirhut College, Muzaffarpur, India",
    degree: "Bachelor of Computer Applications (BCA)",
    score: "75.37%",
    details: "Babasaheb Bhimrao Ambedkar Bihar University (BRABU), Muzaffarpur."
  },
  {
    period: "2020 – 2021",
    institution: "Indraprastha International School, Muzaffarpur, India",
    degree: "Senior School Certificate Examination (Class XII)",
    score: "73.4%",
    details: "Central Board of Secondary Education (CBSE), New Delhi."
  },
  {
    period: "2018 – 2019",
    institution: "Indraprastha International School, Muzaffarpur, India",
    degree: "Secondary School Examination (Class X)",
    score: "82.8%",
    details: "Central Board of Secondary Education (CBSE), New Delhi."
  }
];

export const EXPERIENCES = [
  {
    period: "INTERNSHIP",
    role: "Big Data & Business Analytics Group Intern",
    company: "IBM SkillsBuild (Organized by Bharat Cares)",
    location: "Remote / Online",
    description: "Completed a group internship on Big Data and Business Analytics under the IBM SkillsBuild program.",
    achievements: [
      "Applied structured problem-solving and analytical thinking to real-world data scenarios.",
      "Reinforced core database management and analytics fundamentals.",
      "Worked in a team environment analyzing big data pipelines and metrics."
    ],
    tech: ["Big Data", "Business Analytics", "Database Management", "Problem Solving"]
  }
];

export const ACHIEVEMENTS = [
  {
    title: "LeetCode Knight",
    badge: "1906 Rating",
    description: "Solved 1000+ Data Structures & Algorithms problems across arrays, strings, trees, graphs, and dynamic programming with a peak contest rating of 1906."
  },
  {
    title: "Shaastra Programming Contest (IIT Madras)",
    badge: "Finalist",
    description: "Selected for the National Finals at Shaastra Programming Contest organized by IIT Madras."
  },
  {
    title: "Debug Arena (Delhi University)",
    badge: "Participant",
    description: "Contested in the competitive coding Debug Arena hackathon at Delhi University."
  },
  {
    title: "Hack or Crack 2.0 (Manav Rachna University)",
    badge: "Participant",
    description: "Participated in national level coding contest Hack or Crack 2.0."
  },
  {
    title: "NCAT (Naukri Campus Aptitude Test)",
    badge: "Rank 4714",
    description: "Secured All-India Rank 4714 in NCAT National Aptitude Test."
  }
];

export const CODE_SNIPPET = `// Developer Resume Profile
const developer = {
  name: "HAQUENAWAZ KHAN",
  title: "Software Developer | Java Full Stack & MERN",
  github: "https://github.com/hnkrs45",
  linkedin: "https://www.linkedin.com/in/hnkrs45",
  leetCode: "https://leetcode.com/u/haquenawaz",
  education: "MCA (CGPA: 8.62) @ C-DAC Noida",
  leetCodeRank: "LeetCode Knight (1000+ Solved, Rating: 1906)",
  primaryStack: ["Java 17", "Spring Boot 3", "React 19", "MERN", "MySQL", "Docker"],
  location: "Delhi NCR, India",
  
  getProfileSummary: function() {
    return \`Building scalable production-grade applications with Java Spring Boot and React.\`;
  }
};

console.log(developer.getProfileSummary());`;
