// Skills Section Logos
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import figmaLogo from './assets/tech_logo/figma.png';

export const SkillsInfo = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C', logo: cLogo },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'SQL', logo: mysqlLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
  {
    title: 'CS Fundamentals',
    skills: [
      { name: 'OOP', logo: javaLogo },
      { name: 'DSA', logo: cppLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 3,
      role: "Business Analyst Intern, then Project Manager Intern (full-time)",
      company: "IT Geeks (Shopify Plus agency)",
      date: "Dec 2025 - Jun 2026",
      desc: "Handled requirements and client communication for nine US engagements. Reconciled product and order data between NetSuite and Salsify, mapped Shopify to NetSuite fields in Celigo, and ran user acceptance testing before sign-off.",
      skills: ["Shopify Plus", "NetSuite", "Celigo", "Salsify", "Requirements", "UAT"],
    },
    {
      id: 0,
      role: "IT Intern",
      company: "Bharat Sanchar Nigam Limited (BSNL)",
      date: "May 2025 - July 2025",
      desc: "Designed IP addressing and subnetting schemes using Wireshark. Built and maintained a departmental website with HTML5, CSS3, JavaScript, Bootstrap. Assisted in server management, updates, security checks, and performance monitoring. Gained hands-on experience in network configuration, troubleshooting, and web development.",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Bootstrap",
        "Wireshark",
        "Network Configuration",
        "Server Management",
        "Web Development",
      ],
    },
    {
      id: 1,
      role: "Digital Marketing Manager (Internship)",
      company: "Oceans Fay",
      date: "August 2022 - September 2022",
      desc: "Executed digital marketing strategies, managed content creation, web design, and social media campaigns. Developed marketing materials and maintained online presence to enhance brand visibility and engagement.",
      skills: [
        "Digital Marketing",
        "Content Management",
        "Web Design",
        "Social Media",
        "HTML",
        "CSS",
      ],
    },
    {
      id: 2,
      role: "Marketing Manager (Part-Time)",
      company: "Maple Ridge Institute",
      date: "March 2024 - May 2024",
      desc: "Led strategic marketing campaigns and operations management. Coordinated marketing initiatives, analyzed campaign performance, and implemented strategies to improve brand awareness and customer acquisition.",
      skills: [
        "Strategic Marketing",
        "Operations Management",
        "Campaign Management",
        "Analytics",
        "Brand Management",
      ],
    },
  ];
  

export const education = [
  {
    id: 0,
    school: "Shri G.S. Institute of Technology & Science (SGSITS), Indore",
    date: "2022 - 2026",
    grade: "6.53 CGPA",
    desc: "Graduated 2026 with a B.Tech in Information Technology (RGPV University).",
    degree: "Bachelor of Technology - B.Tech (Information Technology)",
  },
  {
    id: 1,
    school: "Joy Senior Secondary School, Vijay Nagar, Jabalpur",
    date: "2021",
    grade: "90.8%",
    desc: "CBSE Class XII, Physics, Chemistry, Mathematics and Computer Science.",
    degree: "CBSE Class XII - PCM with Computer Science",
  },
  {
    id: 2,
    school: "Joy Senior Secondary School, Vijay Nagar, Jabalpur",
    date: "2019",
    grade: "91.8%",
    desc: "CBSE Class X, Science, Mathematics and Computer Applications.",
    degree: "CBSE Class X - Science with Computer Application",
  },
];

export const certifications = [
  "Deloitte Cyber Job Simulation (Forage job simulation, Aug 2025)",
];

export const projects = [
  {
    id: 0,
    title: "Hunterrr",
    description:
      "Finds remote, entry-level jobs that someone in India can actually take, and explains why each one is on the list. Collects postings from company job boards on a schedule into PostgreSQL, and checks its own accuracy against hand-labelled postings in CI. AI-assisted: built with Claude Code, and I review what it produces. The live app is invite-only.",
    tags: ["Python", "PostgreSQL", "GitHub Actions", "Next.js"],
    github: "https://github.com/Srijan1419/hunterrr",
  },
  {
    id: 1,
    title: "Student Attendance (college project)",
    description:
      "College project: a serverless check-in and daily report API with two simple web pages. No authentication yet.",
    tags: ["Java", "AWS Lambda", "DynamoDB"],
    github: "https://github.com/Srijan1419/CC-Student-Attendance",
  },
  {
    id: 2,
    title: "Vardhman Pharma website (unpaid design concept)",
    description:
      "Unpaid design concept for a pharma wholesaler's website. Sample content, not a live business site.",
    tags: ["React", "Vite"],
    github: "https://github.com/Srijan1419/vardhman-pharma-website",
  },
  {
    id: 3,
    title: "Indore Esports (college project)",
    description:
      "College project: a front-end esports community site with sample data. No backend.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/Srijan1419/Indore-Esports-",
  },
];
