import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata = {
  title: "Resume | Karthik C M — B.Tech CSE & Software Developer",
  description: "Printable ATS-friendly CV for Karthik C M.",
};

export default function ResumePage() {
  const resumeProjects = PROJECTS.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#f2f6fc] py-8 dark:bg-[#070c18] print:bg-white print:py-0">
      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-[#d6e3f8] bg-white px-4 py-2 text-sm font-semibold text-[#1e3a5f] transition-colors hover:bg-[#f6f9ff] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
        <PrintResumeButton />
      </div>

      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-lg sm:p-12 print:max-w-none print:rounded-none print:border-0 print:p-6 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-blue-900 pb-6 text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl">
            KARTHIK C M
          </h1>
          <p className="mt-1 text-sm font-semibold text-blue-800">
            B.Tech Computer Science &amp; Engineering &bull; Software &amp; AI Developer
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-blue-800" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-blue-800" />
              {PROFILE.phone}
            </span>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:underline">
              <Mail className="h-3.5 w-3.5 text-blue-800" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <Linkedin className="h-3.5 w-3.5 text-blue-800" />
              linkedin.com/in/{PROFILE.linkedinHandle}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <Github className="h-3.5 w-3.5 text-blue-800" />
              github.com/{PROFILE.githubHandle}
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="border-b border-slate-300 pb-1 font-display text-sm font-extrabold uppercase tracking-wider text-blue-900">
            Professional Summary
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            Results-driven and detail-oriented Computer Science and Engineering student with a strong academic foundation (CGPA: 9.0) and hands-on experience building AI-driven web and mobile applications. Proven ability to implement modern frontend frameworks, RESTful APIs, cloud databases, and AI pipelines across Vercel, Google Play Store, and Apple App Store. Seeking an entry-level position to contribute to innovative software development, system architecture, or IT solutions.
          </p>
        </section>

        {/* Education */}
        <section className="mt-6">
          <h2 className="border-b border-slate-300 pb-1 font-display text-sm font-extrabold uppercase tracking-wider text-blue-900">
            Education
          </h2>
          {EDUCATION.map((edu) => (
            <div key={edu.institution} className="mt-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  {edu.institution} <span className="font-normal text-slate-600">| {edu.location}</span>
                </h3>
                <span className="text-xs font-semibold text-slate-600">{edu.period}</span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="italic text-slate-700">{edu.degree}</span>
                <span className="font-bold text-blue-900">{edu.score}</span>
              </div>
            </div>
          ))}
        </section>

        {/* Technical Skills */}
        <section className="mt-6">
          <h2 className="border-b border-slate-300 pb-1 font-display text-sm font-extrabold uppercase tracking-wider text-blue-900">
            Technical Skills
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
            {SKILL_GROUPS.map((group) => (
              <li key={group.title}>
                <span className="font-bold text-slate-900">{group.title}: </span>
                <span>{group.items.join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Key Projects */}
        <section className="mt-6">
          <h2 className="border-b border-slate-300 pb-1 font-display text-sm font-extrabold uppercase tracking-wider text-blue-900">
            Projects
          </h2>
          <div className="mt-3 space-y-3.5">
            {resumeProjects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    {project.title}{" "}
                    <span className="font-normal text-slate-600">— {project.tagline}</span>
                  </h3>
                  {project.liveUrl || project.repoUrl ? (
                    <a
                      href={project.liveUrl ?? project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-blue-800 hover:underline"
                    >
                      <span>{project.domainLabel}</span>
                      <ExternalLink className="h-3 w-3 no-print" />
                    </a>
                  ) : null}
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  Stack: {project.stack.join(" · ")}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-6">
          <h2 className="border-b border-slate-300 pb-1 font-display text-sm font-extrabold uppercase tracking-wider text-blue-900">
            Certifications
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title}>
                <span className="font-bold text-slate-900">{cert.title}</span> — {cert.description}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
