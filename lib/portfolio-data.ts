export const PROFILE = {
  name: "Muhammad Azka Darmawan",
  role: "IT Student · Aspiring Cybersecurity Specialist",
  location: "Bandung, West Java, Indonesia",
  // TODO: Update with your real social links if needed
  email: "azkadarmawan898@gmail.com",
  github: "https://github.com/Mazkad12",
  linkedin: "https://linkedin.com/in/mazkad",
  ctfHandle: "M4.zkad",
};

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  location: string;
  summary?: string;
  highlights: string[];
  current?: boolean;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Backend Engineer Intern (Reconciliation, Clearing, & Settlement)",
    organization: "PT. Penyelesaian Transaksi Elektronik Nasional (PTEN)",
    period: "Jul 2026 – Aug 2026",
    location: "Central Jakarta, Indonesia (On-site)",
    summary:
      "Improved internal data workflows and built backend services for reconciliation and settlement dashboards.",
    highlights: [
      "Built a TypeScript (Node.js) REST API powering real-time analytics on the Merchant Appeal Dashboard.",
      "Created an ETL pipeline to validate and ingest 10k+ Excel rows into PostgreSQL in seconds.",
      "Cut manual reporting time by 80% (from hours to minutes) by centralizing scattered data sources.",
      "Optimized SQL queries, reducing dashboard load times by roughly half.",
      "Added an anomaly detection check to monitor daily performance across multiple payment providers.",
    ],
    current: true,
  },
  {
    title: "Web Penetration Testing Lab (IVMarket)",
    organization: "ID Networkers",
    period: "2025",
    location: "Remote · Security Lab Project",
    highlights: [
      "Performed end-to-end penetration testing against a simulated e-commerce application to uncover and validate exploitable flaws.",
      "Identified and documented high-to-critical vulnerabilities including SQL Injection, Stored XSS, Unrestricted File Upload, Session Token Exposure, and Business Logic Manipulation.",
      "Assessed overall application risk as Critical and wrote a technical report with proof-of-concept steps and practical remediation guidance.",
    ],
  },
  {
    title: "Network Security Trainee",
    organization: "Cyber Physical System Laboratory",
    period: "2024",
    location: "Bandung, Indonesia · Lab Training",
    highlights: [
      "Designed and simulated multi-node network topologies in GNS3 for hands-on routing and troubleshooting practice.",
      "Used Ubuntu and Kali Linux for packet analysis, system administration, and baseline security testing.",
      "Ran controlled network attack simulations in an isolated lab to study traffic behavior and infrastructure weaknesses.",
    ],
  },
];

export interface CertificateItem {
  file?: string;
  url?: string;
  title: string;
  issuer: string;
  category: "Cybersecurity" | "CTF" | "AI & Data" | "Programming";
  issued?: string;
  credentialId?: string;
}

export const COMPETITIONS: CertificateItem[] = [
  {
    file: "SertifCTFMeta4sec.pdf",
    title: "Meta4sec Capture The Flag",
    issuer: "Meta4sec",
    category: "CTF",
  },
  {
    file: "Certificate_NexHUNT_CTF_M4.zkad.pdf",
    title: "NexHUNT CTF (Handle: M4.zkad)",
    issuer: "NexHUNT",
    category: "CTF",
  },
  {
    file: "163_Peserta_MUHAMMAD_AZKA_DARMAWAN.pdf",
    title: "Cybersecurity Competition Participant (#163)",
    issuer: "National Competition",
    category: "CTF",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Associate Network Administrator (Digital Talent Academy)",
    issuer: "Digital Talent Scholarship",
    category: "Cybersecurity",
    issued: "Dec 2026",
    credentialId: "21212088840-4847",
  },
  {
    url: "https://www.credly.com/badges/51b71abe-f557-4e0f-8f63-7363378b9fc3/linked_in_profile",
    title: "IBM SkillsBuild Cybersecurity Certificate",
    issuer: "IBM",
    category: "Cybersecurity",
    issued: "Dec 2026",
    credentialId: "51b71abe-f557-4e0f-8f63-7363378b9fc3",
  },
  {
    title: "Certified Cybersecurity Foundations",
    issuer: "Hackviser",
    category: "Cybersecurity",
    issued: "Nov 2026",
    credentialId: "HV-CORE-22QJKRAT",
  },
  {
    file: "Certificate-of-Completion-Web-Penetration-Testing.pdf",
    title: "Web Penetration Testing",
    issuer: "ID Networkers",
    category: "Cybersecurity",
  },
  {
    file: "Certificate-of-Completion-Classical-Cryptography-for-Beginner.pdf",
    title: "Classical Cryptography for Beginners",
    issuer: "ID Networkers",
    category: "Cybersecurity",
  },
  {
    file: "CyberTask_DeathnoteLab.pdf",
    title: "CyberTask: Deathnote Lab",
    issuer: "CyberTask",
    category: "Cybersecurity",
  },
  {
    file: "CyberTask_Metasploit.pdf",
    title: "CyberTask: Metasploit",
    issuer: "CyberTask",
    category: "Cybersecurity",
  },
  {
    file: "sertif dibimbing cyber.pdf",
    title: "Cyber Security Bootcamp",
    issuer: "Dibimbing.id",
    category: "Cybersecurity",
  },
  {
    file: "sertifcyber1.pdf",
    title: "Cyber Security Fundamentals",
    issuer: "Training Certificate",
    category: "Cybersecurity",
  },
  {
    file: "Certificate Of Participation CTF Webinar_CyberXatria.pdf",
    title: "CTF Webinar — CyberXatria",
    issuer: "CyberXatria",
    category: "CTF",
  },
  {
    file: "Certificate Of Participation CTF Webinar .pdf",
    title: "Capture The Flag Webinar",
    issuer: "CTF Community",
    category: "CTF",
  },
  {
    file: "Sertifikat webinar KK CITI.pdf",
    title: "KK CITI Security Webinar",
    issuer: "KK CITI",
    category: "Cybersecurity",
  },
  {
    file: "SertifDigistar.pdf",
    title: "Digistar Class — Security & Tech",
    issuer: "Telkom Indonesia",
    category: "Programming",
  },
  {
    file: "sertifikatdidistar.pdf",
    title: "Digistar Class — Participation",
    issuer: "Telkom Indonesia",
    category: "Programming",
  },
  {
    file: "E-Certidicate AI Training by Generation Girl.pdf",
    title: "AI Training Program",
    issuer: "Generation Girl",
    category: "AI & Data",
  },
  {
    file: "E-Certificate Telkom AI Space Vol.2 x Generation Girl.pdf",
    title: "Telkom AI Space Vol. 2",
    issuer: "Telkom × Generation Girl",
    category: "AI & Data",
  },
  {
    file: "Completion Certificate for Algorithm & Data Structures with Python.pdf",
    title: "Algorithms & Data Structures with Python",
    issuer: "Course Completion",
    category: "Programming",
  },
  {
    file: "Completion Certificate for C++ Dasar.pdf",
    title: "C++ Dasar (Fundamentals)",
    issuer: "Course Completion",
    category: "Programming",
  },
];

