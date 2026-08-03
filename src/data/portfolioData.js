export const personalInfo = {
  name: "Samir Padghane", firstName: "Samir", brandName: "Samir Padghane", title: "Software Developer",
  location: "Nanded, Maharashtra, India", phone: "+91 97663 70356",
  emails: { primary: "samirpadghane@gmail.com" },
  summary: "Software developer focused on secure, scalable applications. Experienced with identity and access management, Java and Spring Boot backends, React dashboards, and robust REST APIs.",
  resumeUrl: "/SamirPadghane_SDE.pdf",
};

export const socialLinks = { github: "https://github.com/sampadghane", linkedin: "https://linkedin.com/in/samir-padghane-b3046a230" };

export const heroContent = {
  greeting: "Hi, I'm Samir", titleHighlight: "Software Developer",
  subtitle: "I build secure, scalable software with Java, Spring Boot, React, .NET, and REST APIs.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: { text: "Contact Me", href: "mailto:samirpadghane@gmail.com?subject=Hiring%20Inquiry%20-%20Portfolio" },
  ctaResume: { text: "Download Resume", href: "/SamirPadghane_SDE.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Samir Padghane</span>. I am a software developer who builds secure, reliable applications with thoughtful architecture, clean APIs, and user-focused interfaces.`,
  techStack: ["Java", "Spring Boot", "React"],
};

export const skillsContent = {
  badge: "My Process", heading: "Here's how I turn ideas into reliable software",
  description: "I combine secure engineering practices, clear architecture, and iterative delivery to build applications that scale.",
  cards: [
    { number: "01", title: "Discover", text: "I clarify the problem, users, requirements, risks, and constraints before selecting an approach." },
    { number: "02", title: "Design", text: "I shape maintainable architecture, data models, APIs, and responsive user flows before implementation." },
    { number: "03", title: "Develop", text: "I build secure, modular features with strong validation, clear error handling, and reusable components." },
    { number: "04", title: "Deliver", text: "I test, document, refine, and prepare each solution for dependable deployment and future maintenance." },
  ], endText: "Ready to ship!",
};

export const technicalSkills = { categories: [
  { title: "Languages", skills: [{ name: "Java", level: 90 }, { name: "C++", level: 85 }, { name: "C#", level: 80 }, { name: "SQL", level: 80 }] },
  { title: "Backend & Security", skills: [{ name: "Spring Boot", level: 88 }, { name: "Spring Security", level: 85 }, { name: "REST APIs", level: 90 }, { name: "JWT Authentication", level: 85 }] },
  { title: "Frontend", skills: [{ name: "React.js", level: 85 }, { name: "JavaScript", level: 85 }, { name: "HTML5", level: 90 }, { name: "CSS3", level: 85 }] },
  { title: "Data & Platforms", skills: [{ name: "MySQL", level: 85 }, { name: "SQL Server", level: 78 }, { name: "Hibernate / JPA", level: 82 }, { name: ".NET / WPF", level: 75 }] },
  { title: "Tools", skills: [{ name: "Git & GitHub", level: 90 }, { name: "Docker", level: 75 }, { name: "Maven", level: 82 }, { name: "Swagger", level: 80 }] },
  { title: "Core Strengths", skills: [{ name: "Identity & Access Management", level: 85 }, { name: "Role-Based Access Control", level: 88 }, { name: "Data Structures & Algorithms", level: 85 }, { name: "System Design", level: 75 }] },
] };

export const internshipsList = [{
  organization: "SailPoint, Pune, India", role: "Software Developer Intern", duration: "Jan 2025 - Jun 2025",
  skills: ["Desktop Password Reset maintenance", "IdentityNow and IdentityIQ module testing", "Identity lifecycle automation", "QA and deployment validation"],
  tech: ["C#", "REST APIs", "IdentityNow", "IdentityIQ", "IAM"],
}];

export const projects = [
  { id: "iam-system", number: "01", badge: "Flagship Project", title: "Enterprise Identity & Access Management System", description: "A secure IAM application with authentication, hashed password storage, role-based access control, configurable user and role management, multi-step password recovery, granular permissions, and audit logging.", techTags: ["C#", ".NET", "WPF", "SQL", "REST API", "RBAC"], links: { github: "https://github.com/sampadghane/IAM.git", demo: null }, isFlagship: true },
  { id: "codeforces-dashboard", number: "02", badge: null, title: "Codeforces Analytics Dashboard", description: "A responsive React dashboard that compares Codeforces users through side-by-side profile analytics, contest history, submissions, solved-problem statistics, and head-to-head performance metrics.", techTags: ["React.js", "JavaScript", "REST API", "CSS3", "Vite"], links: { github: "https://github.com/sampadghane/codeforces-visualizer-v2", demo: null }, isFlagship: false },
  { id: "airbnb-platform", number: "03", badge: null, title: "Airbnb Booking Platform", description: "A backend hotel-booking platform built with layered Spring Boot architecture, JWT authentication, role-based authorization, RESTful booking and inventory APIs, Stripe payments, and dynamic room pricing.", techTags: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "Docker", "Stripe"], links: { github: null, demo: null }, isFlagship: false },
];

export const certificates = { featured: [
  { name: "C++ Basic Structures: Vectors, Pointers, Strings, and Files", issuer: "Codio via Coursera", icon: "C++", url: "/assets/certificates/cpp-basic-structures.pdf" },
  { name: "Data Structures and Algorithms Using Java", issuer: "Infosys Springboard", icon: "DSA", url: "/assets/certificates/dsa-java.pdf" },
  { name: "Python for Data Science", issuer: "Coding Blocks", icon: "Py", url: "/assets/certificates/python-data-science.pdf" },
  { name: "Data Science vs Big Data vs Data Analytics", issuer: "IBM SkillsBuild / Simplilearn", icon: "IBM", url: "/assets/certificates/ibm-data-science.pdf" },
] };

export const education = {
  degree: "B.Tech in Computer Engineering", institution: "Vishwakarma Institute of Information Technology, Pune", cgpa: "8.1", graduation: "Dec 2021 - Jun 2025",
  highlights: ["400+ Data Structures and Algorithms problems solved", "Published a research paper on a driver drowsiness detection system", "Microsoft Certified: Microsoft Power BI Data Analyst"],
};

export const softSkillsList = [
  { name: "Problem Solving", icon: "01", desc: "Analytical debugging and data-driven decision-making for dependable software." },
  { name: "Communication", icon: "02", desc: "Clear written documentation and concise technical updates for cross-functional teams." },
  { name: "Collaboration", icon: "03", desc: "Effective teamwork with engineers, QA, and stakeholders to improve delivery." },
  { name: "Ownership", icon: "04", desc: "A proactive, detail-oriented approach to reliability, security, and maintainability." },
];

export const footerContent = {
  taglines: ["Software Development", "Secure Systems & APIs", "Java | Spring Boot | React"], credential: "B.Tech Computer Engineering | GPA 8.1", copyright: `© ${new Date().getFullYear()} Samir Padghane | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID", templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID", publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
