export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "email";
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillCategory {
  number: string;
  title: string;
  layout?: "wrap" | "list";
  comfortable: SkillItem[];
  learning?: SkillItem[];
}

export interface ProjectItem {
  title: string;
  image: string;
  imageAlt: string;
  category: string;
  description: string;
  role: string;
  tech: string;
  github: string;
  live?: string;
  status: "Completed" | "In Progress";
}

export interface AchievementItem {
  number: string;
  title: string;
  badge: string;
  tone: "dark" | "teal" | "outline";
  pulsingDot?: boolean;
  recognition: string;
  event?: string;
  award?: string;
  currentStage?: string;
  description: string;
}

export interface BeyondLeadershipItem {
  role: string;
  org: string;
  description: string;
  icon: "users" | "lightbulb" | "briefcase" | "book";
  tier: "leadership" | "membership";
}

export interface BeyondEventItem {
  label: string;
  text: string;
}

export const SITE_CONTENT = {
  brand: {
    wordmark: "Abinaya",
    title: "Abinaya Velliyangiri — Software Developer",
    description:
      "M.Sc. Software Systems Student & Aspiring Software Developer. Somewhere between an idea and its implementation, you'll find me.",
  },
  navLinks: [
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Achievements", href: "#achievements", id: "achievements" },
    { label: "Beyond the Code", href: "#beyond-the-code", id: "beyond-the-code" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] as NavLink[],
  hero: {
    greeting: "Hi there, Abinaya Velliyangiri here!",
    headlineTop: "SOFTWARE",
    headlineBottom: "DEVELOPER",
    taglineLeft:
      "Somewhere between an idea and its implementation, you'll find me.",
    taglineRight:
      "M.Sc. Software Systems Student & Aspiring Software Developer",
    focusStrip:
      "Currently exploring → Artificial Intelligence ✦ Web Development ✦ Computer Vision",
    locationLine: "Tamil Nadu, India · Open to internships & hackathons",
    primaryCta: {
      label: "Peek at My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Let's Connect",
      href: "#contact",
    },
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/Abinaya7V",
        platform: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/abinaya-velliyangiri-ba23863a5/",
        platform: "linkedin",
      },
      {
        label: "Email",
        href: "mailto:abinayavelliyangiri@gmail.com",
        platform: "email",
      },
    ] as SocialLink[],
    badge: {
      lanyardText: "ABINAYA VELLIYANGIRI",
      firstName: "ABINAYA",
      lastName: "VELLIYANGIRI",
      idNumber: "ID 2026",
      department: "M.Sc / SOFTWARE SYSTEMS",
      photoSrc: "/images/abinaya.jpg",
      photoAlt: "Abinaya Velliyangiri speaking at a podium",
      objectPosition: "85% 35%",
    },
  },
  about: {
    heading: "About me",
    photo: {
      src: "/images/about.jpg",
      alt: "Portrait of Abinaya Velliyangiri",
      objectPosition: "0% 50%",
    },
    statement:
      "I'm passionate about building meaningful digital experiences and exploring how emerging technologies can solve real-world problems. I enjoy bringing ideas to life through development, experimentation and collaboration, always looking for something new to learn and build.",
    stats: [
      {
        value: "04",
        label: "Featured Projects",
        variant: "light" as const,
        padZero: true,
        decimals: 0,
      },
      {
        value: "8.97",
        label: "Current CGPA",
        variant: "slate" as const,
        padZero: false,
        decimals: 1,
      },
      {
        value: "2030",
        label: "Graduation Year",
        variant: "light" as const,
        padZero: false,
        decimals: 0,
      },
      {
        value: "Cybersecurity",
        label: "Currently Exploring",
        variant: "slate" as const,
        isText: true,
      },
    ],
    whatIDoLabel: "What I do",
    whatIDo: [
      {
        number: "01",
        title: "Full-Stack Development",
        description:
          "Building functional, responsive web applications from frontend to backend.",
      },
      {
        number: "02",
        title: "AI & Machine Learning",
        description:
          "Exploring intelligent systems and developing practical AI-powered solutions.",
      },
      {
        number: "03",
        title: "Computer Vision & Cloud Technology",
        description:
          "Working with visual recognition technologies and exploring scalable cloud-based applications.",
      },
      {
        number: "04",
        title: "UI/UX & Frontend Development",
        description:
          "Designing intuitive interfaces and creating engaging digital experiences.",
      },
    ],
    leadershipLabel: "Leadership & Involvement",
    leadership: [
      {
        role: "Joint Secretary",
        organisation: "Department Association",
      },
      {
        role: "Co-Convener",
        organisation: "Institution's Innovation Council (IIC@KEC)",
      },
    ],
  },
  skills: {
    heading: "Skills",
    subheading: "Tools and technologies I work with.",
    categories: [
      {
        number: "01",
        title: "Programming Languages",
        comfortable: [
          { name: "C", icon: "c" },
          { name: "C++", icon: "cpp" },
          { name: "Java", icon: "java" },
          { name: "JavaScript", icon: "javascript" },
          { name: "SQL", icon: "sql" },
        ],
        learning: [{ name: "Python", icon: "python" }],
      },
      {
        number: "02",
        title: "Frontend Development",
        comfortable: [
          { name: "HTML5", icon: "html5" },
          { name: "CSS3", icon: "css3" },
          { name: "JavaScript", icon: "javascript" },
          { name: "Bootstrap 5", icon: "bootstrap" },
          { name: "Tailwind CSS", icon: "tailwind" },
          { name: "Responsive Web Design", icon: "responsive" },
        ],
      },
      {
        number: "03",
        title: "Backend Development",
        comfortable: [
          { name: "Node.js", icon: "nodejs" },
          { name: "Express.js", icon: "express" },
          { name: "PHP", icon: "php" },
        ],
        learning: [{ name: "PostgreSQL", icon: "postgresql" }],
      },
      {
        number: "04",
        title: "AI & Machine Learning",
        layout: "list",
        comfortable: [
          { name: "Python", icon: "python" },
          { name: "Scikit-learn", icon: "scikitlearn" },
          { name: "Voice Biometric Processing", icon: "voice" },
          { name: "MFCC Feature Extraction", icon: "mfcc" },
          { name: "Support Vector Machines (SVM)", icon: "svm" },
        ],
      },
      {
        number: "05",
        title: "Databases & Cloud Technology",
        comfortable: [
          { name: "MongoDB", icon: "mongodb" },
          { name: "MySQL", icon: "mysql" },
          { name: "MongoDB Atlas", icon: "mongodb" },
          { name: "AWS EC2", icon: "awsec2" },
          { name: "AWS RDS", icon: "awsrds" },
          { name: "Render", icon: "render" },
        ],
        learning: [{ name: "Cybersecurity", icon: "cybersecurity" }],
      },
      {
        number: "06",
        title: "Design & Development Tools",
        layout: "list",
        comfortable: [
          { name: "Git", icon: "git" },
          { name: "GitHub", icon: "github" },
          { name: "Figma", icon: "figma" },
          { name: "VS Code", icon: "vscode" },
          { name: "Apache", icon: "apache" },
        ],
      },
    ] as SkillCategory[],
  },
  projects: {
    heading: "Projects",
    subheading: "Selected work, built to solve real problems.",
    items: [
      {
        title: "TribalEarth AI",
        image: "/images/projects/tribalearth.png",
        imageAlt: "TribalEarth AI Forest Rights Act claim management platform screenshot",
        category: "AI · Social Impact · Document Processing",
        description:
          "A digital platform designed to simplify and digitise Forest Rights Act (FRA) claim management. It supports document processing, claim verification, stage-wise tracking and transparent record management.",
        role: "Took responsibility for the complete technical development of the platform. Independently handled the frontend, backend, document-processing workflows and core application functionality as part of a collaborative team project.",
        tech: "HTML · CSS · JavaScript · Node.js · Express.js · SQLite · Multer · Tesseract OCR · Turf.js",
        github: "https://github.com/Abinaya7V/tribalEarth/",
        live: "https://tribalearth-ai.onrender.com/",
        status: "Completed",
      },
      {
        title: "CrimeGraph",
        image: "/images/projects/crimegraph.png",
        imageAlt: "CrimeGraph criminal network analysis interface screenshot",
        category: "Graph Analytics · Data Visualisation · Intelligence Systems",
        description:
          "A graph-based criminal network analysis project designed to analyse criminal inputs and visualise relationships between connected entities, helping identify patterns and connections within criminal data.",
        role: "A 100% solo project. Independently conceptualised, designed and developed the entire project, taking ownership of everything from the initial idea and architecture to interface design and implementation.",
        tech: "React · Vite · JavaScript · Cytoscape.js · Graph Analytics",
        github: "https://github.com/Abinaya7V/CrimeGraph",
        status: "Completed",
      },
      {
        title: "VocalID",
        image: "/images/projects/vocalid.png",
        imageAlt: "VocalID voice biometric attendance system screenshot",
        category: "AI · Machine Learning · Voice Biometrics",
        description:
          "A voice biometric attendance system that uses speaker recognition to identify students through their voice. The platform includes voice registration, authentication and faculty attendance management features.",
        role: "Contributed across the frontend, backend and machine-learning components, integrating voice-processing and speaker-recognition functionality into a unified voice biometric attendance system as part of a team project.",
        tech: "HTML · CSS · JavaScript · Tailwind CSS · Bootstrap · Node.js · Express.js · MongoDB · Python · Librosa · NumPy · Scikit-learn · MFCC · SVC",
        github: "https://github.com/Abinaya7V/vocalid-using-ml",
        status: "Completed",
      },
      {
        title: "Campus Plate",
        image: "/images/projects/campusplate.png",
        imageAlt: "Campus Plate student meal-credit and delivery portal screenshot",
        category: "Full-Stack Development · Campus Solutions · Food Technology",
        description:
          "A three-stakeholder campus food platform connecting students, hostels and Swiggy delivery partners. It introduces a meal-credit concept that allows students to skip a hostel mess meal and convert its value into credits, while supporting coordinated group food deliveries.",
        role: "Responsible for developing the student-facing portal of the platform, focusing on student workflows for skipping mess meals, managing meal credits and accessing coordinated food delivery services as part of a collaborative team project.",
        tech: "React · TypeScript · Tailwind CSS · Vite",
        github: "https://github.com/Abinaya7V/CampusPlate",
        status: "In Progress",
      },
    ] as ProjectItem[],
  },
  achievements: {
    heading: "Achievements",
    subheading: "Recognition from hackathons, project presentations and academics.",
    items: [
      {
        number: "01",
        title: "Merit Scholarship Award",
        badge: "₹20,000 Cash Prize",
        tone: "outline",
        recognition: "Merit Scholarship – First Year",
        description:
          "Received the Merit Scholarship Award at the end of the first year for securing second place in recognition of academic performance.",
      },
      {
        number: "02",
        title: "Ideathon 2026",
        badge: "First Prize",
        tone: "dark",
        recognition: "First Prize",
        description:
          "Secured First Prize in an ideation event that encourages students to present innovative ideas and propose solutions to real-world problems.",
      },
      {
        number: "03",
        title: "Proof of Concept (POC) Presentation – 2026",
        badge: "First Prize",
        tone: "dark",
        recognition: "First Prize",
        description:
          "Secured First Prize in a project presentation event focused on demonstrating the feasibility, functionality and practical potential of a proposed solution.",
      },
      {
        number: "04",
        title: "Techno Cultural Fest 2026",
        badge: "Third Prize",
        tone: "teal",
        recognition: "Third Prize",
        description:
          "Secured Third Prize in an inter-event project presentation, showcasing the concept, implementation and practical application of a technical solution.",
      },
      {
        number: "05",
        title: "Hackwave 2025",
        badge: "First Phase · Third Prize",
        tone: "teal",
        description:
          "Achieved recognition at Hackwave 2025 for project-related performance.",
      },
      {
        number: "06",
        title: "Cohort 9 ThingQbator – Cisco & NASSCOM",
        badge: "Shortlisted · Round 2",
        tone: "outline",
        pulsingDot: true,
        currentStage: "Prototype Phase",
        description:
          "Shortlisted for the second round of the Cohort 9 ThingQbator programme, supported by Cisco and NASSCOM. Currently progressing through the Prototype Phase, developing the selected idea into a functional prototype.",
      },
    ] as AchievementItem[],
  },
  beyondTheCode: {
    heading: "Beyond the Code",
    subheading: "Leadership, memberships and the events I help bring to life.",
    leadershipLabel: "Leadership & Responsibilities",
    leadership: [
      {
        role: "Joint Secretary",
        org: "CTPG Department Association",
        description:
          "Serving as Joint Secretary, contributing to departmental activities, student coordination, event planning and organisational responsibilities.",
        icon: "users",
        tier: "leadership",
      },
      {
        role: "Co-Convener",
        org: "Institution's Innovation Council (IIC), Kongu Engineering College",
        description:
          "Serving as Co-Convener, contributing to innovation-oriented initiatives, student engagement and institutional activities under IIC.",
        icon: "lightbulb",
        tier: "leadership",
      },
      {
        role: "Member",
        org: "Freelancers Club",
        description:
          "Active member of the Freelancers Club, engaging in collaborative and skill-oriented activities.",
        icon: "briefcase",
        tier: "membership",
      },
      {
        role: "Member",
        org: "ISTE",
        description:
          "Member of the Indian Society for Technical Education (ISTE).",
        icon: "book",
        tier: "membership",
      },
    ] as BeyondLeadershipItem[],
    eventsLabel: "Event Coordination & Contributions",
    events: [
      {
        label: "Event Coordinator",
        text: "Mescia 2026, Quantum Fest 2026",
      },
      {
        label: "Compering",
        text: "Department Valedictory Function 2025-26, Hackwave Ignite 26",
      },
    ] as BeyondEventItem[],
  },
  contact: {
    label: "CONTACT",
    heading: "Let's work together.",
    description:
      "Looking for an intern, a hackathon teammate or a developer for your next project? Tell me about it and I'll get back to you.",
    ctaLabel: "Start a conversation",
    directEmailLabel: "Or email me directly",
    findMeLabel: "Find me on",
    email: "abinayavelliyangiri@gmail.com",
    linkedin: "https://www.linkedin.com/in/abinaya-velliyangiri-ba23863a5/",
    github: "https://github.com/Abinaya7V",
    phone: "",
    photo: "/images/about.jpg",
    photoAlt: "Portrait of Abinaya Velliyangiri",
    objectPosition: "50% 20%",
    footer: {
      menuLabel: "MENU",
      getInTouchLabel: "GET IN TOUCH",
      copyright: "© 2026 | Abinaya Velliyangiri",
      credit: "Designed and built by Abinaya.",
    },
  },
};
