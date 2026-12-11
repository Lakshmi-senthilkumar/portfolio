import photo from "../assets/lakshmi.jpeg";
import indiaiCertificate from "../assets/indiai.jpeg";
import powerHouseCertificate from "../assets/power_house.jpeg";
import javaCertificate from "../assets/java.pdf";
import css3Certificate from "../assets/css3.jpeg";
import html5Certificate from "../assets/HTML5.pdf";
import cybersecurityCertificate from "../assets/Cybersecurity.pdf";
import troubleshootCertificate from "../assets/Troubleshoot.pdf";
import artificialIntelligenceCertificate from "../assets/Artificial Intelligence.pdf";
import secondRankCertificate from "../assets/second_rank.jpeg";
import secondRankPhoto from "../assets/get_second_rank.jpeg";

export const profile = {
  name: "Lakshmi S",
  photo,
  roles: [
    "Computer Science Student",
    "AI & ML Enthusiast",
    "Front-End Learner",
    "Python Programmer",
  ],
  summary:
    "Aspiring Computer Science student with a strong foundation in programming fundamentals and front-end technologies. Proficient in Python, HTML, and CSS, with a keen interest in Artificial Intelligence and Machine Learning. Possesses strong logical thinking, adaptability, and a passion for continuous learning. Seeking an internship opportunity to enhance technical skills and contribute to innovative projects.",
  email: "lakshmi.s11072008@gmail.com",
  phone: "+91 96779 61121",
  location: "Tirupur, Tamil Nadu",
  linkedin: "Lakshmi S",
  // Replace with your full LinkedIn profile URL when you have it
  linkedinUrl: "https://www.linkedin.com/",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: 9.16, decimals: 2, suffix: "/10", label: "Current CGPA" },
  { value: 2, decimals: 0, suffix: "nd", label: "Rank in Class" },
  { value: 5, decimals: 0, suffix: "+", label: "Certificates" },
  { value: 6, decimals: 0, suffix: "", label: "Technical Skills" },
];

export const education = [
  {
    degree: "B.E. Computer Science and Engineering",
    school: "Jansons Institute of Technology, Coimbatore",
    period: "2025 – 2029",
    score: "Current CGPA: 9.16 / 10",
    current: true,
  },
  {
    degree: "Higher Secondary Education",
    school: "Palaniyammal MGHSS, Tiruppur",
    period: "2024 – 2025",
    score: "89.66%",
  },
  {
    degree: "Secondary Education",
    school: "Palaniyammal MGHSS, Tiruppur",
    period: "2022 – 2023",
    score: "85.6%",
  },
];

export const technicalSkills = [
  { name: "Python" },
  { name: "C++" },
  { name: "C Programming" },
  { name: "HTML & CSS" },
  { name: "Java" },
  { name: "JavaScript" },
];

export const softSkills = [
  "Quick Learning Ability",
  "Teamwork & Collaboration",
  "Leadership",
  "Adaptability",
  "Time Management",
];

export const languages = [
  { name: "Tamil", detail: "Read · Write · Speak" },
  { name: "English", detail: "Read · Write · Speak" },
];

export const certificates = [
  {
    title: "Power Apps Bootcamp",
    issuer: "Brains Club · Jansons Institute of Technology",
    year: "2025",
    image: powerHouseCertificate,
  },
  {
    title: "Foundational Course on Applied Machine Learning and AI",
    issuer: "CII / IND iAi",
    year: "2026",
    image: indiaiCertificate,
  },
  {
    title: "CSS3",
    issuer: "Infosys Springboard",
    year: "2025",
    image: css3Certificate,
  },
  {
    title: "HTML5",
    issuer: "",
    year: "",
    image: html5Certificate,
    documentType: "pdf",
  },
  {
    title: "Cybersecurity",
    issuer: "",
    year: "",
    image: cybersecurityCertificate,
    documentType: "pdf",
  },
  {
    title: "Troubleshooting",
    issuer: "",
    year: "",
    image: troubleshootCertificate,
    documentType: "pdf",
  },
  {
    title: "Artificial Intelligence",
    issuer: "",
    year: "",
    image: artificialIntelligenceCertificate,
    documentType: "pdf",
  },
  { title: "HTML & CSS Fundamentals", issuer: "Udemy", year: "2024" },
  { title: "Python Programming (Basic)", issuer: "Coursera", year: "2025" },
  { title: "JavaScript Basics", issuer: "Udemy", year: "" },
  {
    title: "Java Fundamentals",
    issuer: "Great Learning",
    year: "",
    image: javaCertificate,
    documentType: "pdf",
  },
  { title: "C++ Programming", issuer: "Simplilearn", year: "" },
];

export const achievement = {
  title: "Second Rank & Academic Excellence Award",
  org: "Jansons Institute of Technology",
  period: "2025 – 2026",
  text: "Secured Second Rank and received the Academic Excellence Award, demonstrating consistent academic performance, strong subject knowledge, and dedication towards excellence.",
  image: secondRankCertificate,
  photo: secondRankPhoto,
};
