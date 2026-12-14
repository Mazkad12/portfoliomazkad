"use client";

import { useEffect, useState } from "react";
import { FileText, Printer, X, Mail, MapPin } from "lucide-react";
import { EXPERIENCE, PROFILE } from "@/lib/portfolio-data";

export function ResumeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-colors text-sm cursor-pointer"
      >
        <FileText size={16} />
        View Resume
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <div
            className="bg-white dark:bg-[#111318] border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 print:hidden">
              <div className="flex items-center gap-2.5">
                <FileText size={18} className="text-zinc-500 dark:text-zinc-400" />
                <h2 id="resume-modal-title" className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                  Resume — {PROFILE.name}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer"
                >
                  <Printer size={14} />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close resume modal"
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Resume Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-sm text-zinc-700 dark:text-zinc-300">
              <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{PROFILE.name}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 font-medium mt-0.5">{PROFILE.role}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} />
                    {PROFILE.location}
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white underline-offset-2 hover:underline"
                  >
                    <Mail size={13} />
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Summary
                </h4>
                <p className="leading-relaxed">
                  Final-year Information Technology student focused on cybersecurity (Red Team & Blue Team) and backend web development. Experienced in web penetration testing, network security labs, and building TypeScript/PostgreSQL data pipelines.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                  Experience & Labs
                </h4>
                <div className="space-y-4">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.title}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h5 className="font-semibold text-zinc-900 dark:text-zinc-100">{exp.title}</h5>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 shrink-0">{exp.period}</span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                        {exp.organization} · {exp.location}
                      </p>
                      <ul className="list-disc ml-4 space-y-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {exp.highlights.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                    Security & Tools
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Kali Linux, Nmap, Burp Suite, Wireshark, Metasploit, Python, Bash, GNS3
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                    Development
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    TypeScript, Node.js, PostgreSQL, React, Next.js, Tailwind CSS, Git
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

