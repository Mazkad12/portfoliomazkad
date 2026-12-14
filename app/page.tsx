import Image from "next/image";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ResumeModal } from "@/components/ResumeModal";
import { CertificatesSection } from "@/components/CertificatesSection";
import { Mail, MapPin, Radar, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  SiKalilinux,
  SiBurpsuite,
  SiWireshark,
  SiMetasploit,
  SiPython,
  SiGnubash,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiTypescript,
  SiGit,
} from "react-icons/si";
import {
  PROFILE,
  EXPERIENCE,
  COMPETITIONS,
  CERTIFICATES,
} from "@/lib/portfolio-data";

const NAV_ITEMS = [
  { num: "01", label: "About", id: "#about" },
  { num: "02", label: "Experience", id: "#experience" },
  { num: "03", label: "Stack & Education", id: "#tech-stack" },
  { num: "04", label: "Competitions", id: "#competitions" },
  { num: "05", label: "Certificates", id: "#certificates" },
];

const SECURITY_TOOLS = [
  { name: "Kali Linux", icon: SiKalilinux, color: "text-[#2E6B9E] dark:text-[#8CC4E8]" },
  { name: "Nmap", icon: Radar, color: "text-sky-600 dark:text-sky-400" },
  { name: "Burp Suite", icon: SiBurpsuite, color: "text-[#FF6633]" },
  { name: "Wireshark", icon: SiWireshark, color: "text-[#1679A7]" },
  { name: "Metasploit", icon: SiMetasploit, color: "text-[#3B73BF]" },
  { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
  { name: "Bash", icon: SiGnubash, color: "text-[#4EAA25]" },
];

const DEV_TOOLS = [
  { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-zinc-900 dark:text-white" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
  { name: "Git", icon: SiGit, color: "text-[#F05032]" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-900">
      {/* Mobile & Tablet Sticky Top Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden sticky top-0 z-40 bg-zinc-50/90 dark:bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/80 px-4 py-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex items-center gap-1 min-w-max max-w-5xl mx-auto">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.id}
              className="px-2.5 py-1 rounded-md text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 transition-colors whitespace-nowrap"
            >
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 mr-1">
                {item.num}
              </span>
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 lg:py-16 lg:grid lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-16">
        {/* Left Sticky Sidebar */}
        <aside
          id="home"
          className="relative lg:sticky lg:top-16 lg:self-start pb-10 lg:pb-0 scroll-mt-20"
        >
          <ThemeToggle />

          <div className="flex items-center gap-4 lg:block">
            <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 shrink-0 lg:mb-5">
              <Image
                src="/profile.jpg"
                alt={PROFILE.name}
                width={80}
                height={80}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <div className="min-w-0 pr-12 lg:pr-0">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
                {PROFILE.name}
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm font-medium mt-1">
                {PROFILE.role}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-500 dark:text-zinc-400 text-xs mt-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="shrink-0" />
              {PROFILE.location}
            </span>
          </div>

          <div className="mt-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Handle: <span className="text-zinc-800 dark:text-zinc-200">{PROFILE.ctfHandle}</span>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap gap-2.5 mt-6">
            <ResumeModal />
            <a
              href={`mailto:${PROFILE.email}`}
              className="bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-4 py-2.5 rounded-lg font-semibold inline-flex items-center gap-2 transition-colors text-xs sm:text-sm"
            >
              <Mail size={15} />
              Email
            </a>
          </div>

          {/* Desktop Vertical Section Navigation */}
          <nav
            aria-label="Section navigation"
            className="hidden lg:flex flex-col gap-1 mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800/80"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.id}
                className="group flex items-center gap-3 py-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors">
                  {item.num}
                </span>
                <span className="font-medium">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-6 lg:mt-8 pt-5 border-t border-zinc-200 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <FaGithub size={15} />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <FaLinkedin size={15} />
              LinkedIn
            </a>
          </div>
        </aside>

        {/* Right Main Content Column */}
        <main className="min-w-0 space-y-12">
          {/* 01 / About */}
          <section id="about" className="scroll-mt-20">
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                01
              </span>
              <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                About
              </h2>
            </div>
            <div className="space-y-3.5 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-2xl">
              <p>
                I’m a final-year Information Technology student interested in
                cybersecurity and web development, especially Red Team and Blue
                Team.
              </p>
              <p>
                Currently exploring both sides of cybersecurity, from finding
                vulnerabilities and understanding attacks to detecting and
                defending against them. I also enjoy building websites and
                learning how applications work behind the scenes.
              </p>
              <p>
                I learn mostly through CTFs, labs, projects, and a lot of trial
                and error.
              </p>
            </div>
          </section>

          {/* 02 / Relevant Experience */}
          <section
            id="experience"
            className="pt-10 border-t border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
          >
            <div className="flex items-baseline gap-2.5 mb-7">
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                02
              </span>
              <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                Experience & Security Labs
              </h2>
            </div>

            <div className="space-y-9">
              {EXPERIENCE.map((exp) => (
                <article key={exp.title}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4 mb-1">
                    <h3 className="font-semibold text-zinc-900 dark:text-white text-base leading-snug">
                      {exp.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 shrink-0 sm:pt-0.5 tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      {exp.organization}
                    </span>{" "}
                    · {exp.location}
                  </p>

                  {exp.summary && (
                    <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-2.5 leading-relaxed">
                      {exp.summary}
                    </p>
                  )}

                  <ul className="text-zinc-600 dark:text-zinc-400 text-sm space-y-1.5 list-disc ml-4 leading-relaxed">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 03 / Stack & Education */}
          <section
            id="tech-stack"
            className="pt-10 border-t border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
          >
            <div className="flex items-baseline gap-2.5 mb-6">
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                03
              </span>
              <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                Stack & Education
              </h2>
            </div>

            {/* Technical Dossier Spec Table */}
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80 mb-8 text-sm">
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 shrink-0">
                  Education
                </span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100 sm:text-right">
                  B.Sc. in Information Technology · Final-year student
                </span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 shrink-0">
                  Focus Areas
                </span>
                <span className="text-zinc-700 dark:text-zinc-300 sm:text-right">
                  Web App Pentesting, Network Security, Backend Engineering
                </span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 shrink-0">
                  Lab Environments
                </span>
                <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300 sm:text-right">
                  GNS3 · Kali Linux · Docker
                </span>
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="space-y-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                  Cybersecurity & Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SECURITY_TOOLS.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs px-3 py-1.5 rounded-md font-medium"
                    >
                      <tech.icon className={`w-3.5 h-3.5 ${tech.color}`} />
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                  Development
                </h3>
                <div className="flex flex-wrap gap-2">
                  {DEV_TOOLS.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs px-3 py-1.5 rounded-md font-medium"
                    >
                      <tech.icon className={`w-3.5 h-3.5 ${tech.color}`} />
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04 / Competitions */}
          <section
            id="competitions"
            className="pt-10 border-t border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
          >
            <div className="flex items-baseline gap-2.5 mb-2">
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                04
              </span>
              <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                Competitions
              </h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-5">
              Capture The Flag (CTF) events and cybersecurity competitions I’ve
              participated in.
            </p>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
              {COMPETITIONS.map((item) => (
                <a
                  key={item.file ?? item.url ?? item.title}
                  href={
                    item.url ??
                    (item.file ? `/${encodeURIComponent(item.file)}` : "#")
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-3.5 hover:bg-zinc-100/60 dark:hover:bg-zinc-900/40 -mx-3 px-3 rounded-md transition-colors"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:underline underline-offset-4">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {item.issuer} · {item.category}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 shrink-0 transition-colors">
                    PDF
                    <ExternalLink size={12} />
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* 05 / Certificates */}
          <section
            id="certificates"
            className="pt-10 border-t border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
          >
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  05
                </span>
                <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                  Certificates
                </h2>
              </div>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {CERTIFICATES.length} credentials
              </span>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-5">
              Course completions, security labs, and technical certifications.
            </p>

            <CertificatesSection items={CERTIFICATES} />
          </section>

          {/* Minimalist Footer */}
          <footer className="pt-8 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
            <p>
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
            <div className="flex items-center gap-4 font-mono">
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
