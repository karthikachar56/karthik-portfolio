import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Code2,
  Compass,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { CopyAction } from "@/components/CopyAction";
import { CopyToastProvider } from "@/components/CopyToastProvider";
import { Navbar } from "@/components/Navbar";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

export default function HomePage() {
  return (
    <CopyToastProvider>
      <Navbar />

      <main className="relative overflow-x-clip">
        {/* HERO SECTION */}
        <section id="home" className="relative pb-20 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[540px] w-[980px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#bfdbfe]/50 via-[#dbeafe]/40 to-[#e0f2fe]/50 blur-3xl dark:from-blue-600/20 dark:via-cyan-500/10 dark:to-sky-500/15"
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left Column */}
              <div className="lg:col-span-7">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0b1f3a] sm:text-5xl lg:text-6xl dark:text-white">
                  Karthik{" "}
                  <span className="bg-gradient-to-r from-[#1e3a8a] via-[#1d4ed8] to-[#0284c7] bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-cyan-300">
                    C M
                  </span>
                </h1>

                <p className="mt-4 flex flex-wrap items-center gap-2 text-base font-semibold text-[#1e3a5f] sm:text-lg dark:text-slate-200">
                  <Terminal className="h-5 w-5 text-[#1d4ed8] dark:text-blue-400" />
                  <span>{PROFILE.headlineRole}</span>
                </p>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3b5270] sm:text-lg dark:text-slate-300">
                  {PROFILE.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1e3a8a] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-950/15 transition-all hover:-translate-y-0.5 hover:bg-[#1d4ed8] dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#cdddf8] bg-white px-5 py-3 text-sm font-semibold text-[#0f2342] shadow-xs transition-all hover:border-[#6091ec] hover:text-[#1d4ed8] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#d6e3f8] bg-[#e9f1ff] px-4 py-3 text-sm font-semibold text-[#1e3a8a] transition-colors hover:bg-[#dce8ff] dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <FileText className="h-4 w-4" />
                    <span>View CV</span>
                  </Link>
                </div>

                {/* Quick Social Links */}
                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#4b678f] dark:text-slate-400">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[#0b1f3a] dark:hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>@{PROFILE.githubHandle}</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[#1d4ed8] dark:hover:text-blue-400"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#1d4ed8] dark:text-blue-400" />
                    <span>{PROFILE.shortLocation}</span>
                  </span>
                </div>
              </div>

              {/* Right Column: Portrait Card */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-[#93c5fd]/40 via-[#bfdbfe]/30 to-[#bae6fd]/40 blur-2xl dark:from-blue-600/20 dark:via-cyan-500/15 dark:to-sky-500/20"
                  />
                  <div className="overflow-hidden rounded-3xl border border-[#d0e0fa] bg-white p-3 shadow-xl shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900">
                    <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#eaf1ff] dark:bg-slate-800">
                      <Image
                        src="/profile.jpg"
                        alt="Karthik C M — Software, Mobile & AI Developer"
                        width={600}
                        height={690}
                        priority
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#dfeafc] bg-[#f4f8ff] px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e3a8a] text-white dark:bg-blue-600">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] dark:text-blue-400">
                            Sapthagiri NPS University
                          </div>
                          <div className="text-xs text-[#4b678f] dark:text-slate-400">
                            B.Tech CSE &bull; 9.0 CGPA
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & TECHNICAL BENTO SECTION */}
        <section id="about" className="border-t border-[#dbe7fa] bg-[#f8fbff] py-20 dark:border-slate-800/80 dark:bg-[#090e1c]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#1e40af] dark:text-blue-400">
                <Sparkles className="h-3.5 w-3.5" /> Profile &amp; Skills
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0b1f3a] sm:text-4xl dark:text-white">
                About Me
              </h2>
              <p className="mt-3 text-base text-[#3b5270] dark:text-slate-300">
                Academic foundation, full-stack engineering capabilities, and core technical tools.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Professional Bio */}
              <div className="rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 sm:p-7 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-bold text-[#0b1f3a] dark:text-white">
                  <Compass className="h-5 w-5 text-[#1d4ed8] dark:text-blue-400" />
                  <h3>Professional Summary</h3>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-[#3b5270] sm:text-base dark:text-slate-300">
                  {PROFILE.aboutBio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 sm:p-7 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-bold text-[#0b1f3a] dark:text-white">
                  <GraduationCap className="h-5 w-5 text-[#1d4ed8] dark:text-blue-400" />
                  <h3>Education</h3>
                </div>
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-lg font-bold text-[#0b1f3a] dark:text-white">
                        {edu.institution}
                      </h4>
                      <span className="rounded-lg border border-[#c7daf8] bg-[#eef4ff] px-3 py-1 font-mono text-xs font-bold text-[#1e3a8a] dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
                        {edu.score}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#1d4ed8] dark:text-blue-400">
                      {edu.degree}
                    </p>
                    <p className="text-xs font-medium text-[#5c7494] dark:text-slate-400">
                      {edu.period} &bull; {edu.location}
                    </p>
                    <ul className="space-y-2 border-t border-[#e6effd] pt-3 text-sm text-[#3b5270] dark:border-slate-800 dark:text-slate-300">
                      {edu.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8] dark:bg-blue-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Direct Comms */}
              <div className="rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 sm:p-7 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-bold text-[#0b1f3a] dark:text-white">
                  <Mail className="h-5 w-5 text-[#1d4ed8] dark:text-blue-400" />
                  <h3>Direct Communications</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#dfeafc] bg-[#f7faff] px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-2.5 truncate text-sm font-medium text-[#1e3a5f] hover:text-[#1d4ed8] dark:text-slate-200 dark:hover:text-blue-400"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <CopyAction
                      value={PROFILE.email}
                      label="email"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#d6e3f8] bg-white text-[#4b678f] hover:bg-[#eef4ff] hover:text-[#0b1f3a] dark:border-slate-700 dark:bg-transparent dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#dfeafc] bg-[#f7faff] px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <a
                      href="tel:+917411490271"
                      className="flex items-center gap-2.5 text-sm font-medium text-[#1e3a5f] hover:text-[#1d4ed8] dark:text-slate-200 dark:hover:text-blue-400"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400" />
                      <span>{PROFILE.phone}</span>
                    </a>
                    <CopyAction
                      value="+917411490271"
                      label="phone number"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#d6e3f8] bg-white text-[#4b678f] hover:bg-[#eef4ff] hover:text-[#0b1f3a] dark:border-slate-700 dark:bg-transparent dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-[#dfeafc] bg-[#f7faff] px-3.5 py-2.5 text-sm text-[#3b5270] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                    <MapPin className="h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              {/* Technical Core & Tooling */}
              <div className="rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 sm:p-7 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-bold text-[#0b1f3a] dark:text-white">
                  <Layers className="h-5 w-5 text-[#1d4ed8] dark:text-blue-400" />
                  <h3>Technical Stack &amp; Platforms</h3>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.title}>
                      <div className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#5c7494] dark:text-slate-400">
                        {group.title}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-[#d6e3f8] bg-[#f5f9ff] px-2.5 py-1 text-xs font-medium text-[#1e3a5f] dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SHOWCASE */}
        <section id="projects" className="border-t border-[#dbe7fa] bg-[#f2f6fc] py-20 dark:border-slate-800/80 dark:bg-[#070c18]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#1e40af] dark:text-blue-400">
                  <Code2 className="h-3.5 w-3.5" /> GitHub &amp; Vercel Deployments
                </span>
                <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0b1f3a] sm:text-4xl dark:text-white">
                  Projects &amp; Applications
                </h2>
                <p className="mt-3 text-base text-[#3b5270] dark:text-slate-300">
                  AI-driven platforms, full-stack web applications, and campus tools from my GitHub and Vercel deployments.
                </p>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#cdddf8] bg-white px-4 py-2.5 text-sm font-semibold text-[#0f2342] shadow-xs transition-colors hover:border-[#6091ec] hover:text-[#1d4ed8] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <ProjectsShowcase />
          </div>
        </section>

        {/* CERTIFICATIONS & CREDENTIALS */}
        <section id="certifications" className="border-t border-[#dbe7fa] bg-[#f8fbff] py-20 dark:border-slate-800/80 dark:bg-[#090e1c]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#1e40af] dark:text-blue-400">
                  <Award className="h-3.5 w-3.5" /> Verified Credentials
                </span>
                <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0b1f3a] sm:text-4xl dark:text-white">
                  Certifications &amp; Resume
                </h2>
                <p className="mt-3 text-base text-[#3b5270] dark:text-slate-300">
                  Verified training in Python programming, spreadsheet modeling, and AI-assisted workflows.
                </p>
              </div>
              <Link
                href="/resume"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1e3a8a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d4ed8] dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <FileText className="h-4 w-4" />
                <span>Open Printable Resume</span>
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 transition-all hover:border-[#7ca3ef] hover:shadow-md dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-blue-500/40"
                >
                  <div>
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf1ff] text-[#1e3a8a] dark:bg-blue-500/15 dark:text-blue-300">
                      <Award className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0b1f3a] dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#1d4ed8] dark:text-blue-400">
                      {cert.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#3b5270] dark:text-slate-300">
                      {cert.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#ebf2fd] pt-4 dark:border-slate-800">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#eff5ff] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1e3a5f] dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="border-t border-[#dbe7fa] bg-[#f2f6fc] py-20 dark:border-slate-800/80 dark:bg-[#070c18]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#1e40af] dark:text-blue-400">
                <Mail className="h-3.5 w-3.5" /> Connect
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0b1f3a] sm:text-4xl dark:text-white">
                Get in Touch
              </h2>
              <p className="mt-3 text-base text-[#3b5270] dark:text-slate-300">
                Open to entry-level software engineering roles, AI systems development, and technical collaborations.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col justify-between rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900/75">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf1ff] text-[#1e3a8a] dark:bg-blue-500/15 dark:text-blue-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0b1f3a] dark:text-white">
                    Email
                  </h3>
                  <p className="mt-1 truncate text-sm text-[#3b5270] dark:text-slate-300">
                    {PROFILE.email}
                  </p>
                </div>
                <div className="mt-5 flex gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#1e3a8a] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] dark:bg-blue-600"
                  >
                    Send Email
                  </a>
                  <CopyAction
                    value={PROFILE.email}
                    label="email"
                    buttonText="Copy"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6e3f8] bg-[#f7faff] px-3 py-2 text-xs font-semibold text-[#1e3a5f] hover:bg-[#eaf1ff] dark:border-slate-700 dark:bg-transparent dark:text-slate-200 dark:hover:bg-slate-800"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900/75">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf1ff] text-[#1e3a8a] dark:bg-blue-500/15 dark:text-blue-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0b1f3a] dark:text-white">
                    Telephone
                  </h3>
                  <p className="mt-1 text-sm text-[#3b5270] dark:text-slate-300">
                    {PROFILE.phone}
                  </p>
                </div>
                <div className="mt-5 flex gap-2">
                  <a
                    href="tel:+917411490271"
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#0f294a] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1e3a8a] dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    Call Now
                  </a>
                  <CopyAction
                    value="+917411490271"
                    label="phone"
                    buttonText="Copy"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6e3f8] bg-[#f7faff] px-3 py-2 text-xs font-semibold text-[#1e3a5f] hover:bg-[#eaf1ff] dark:border-slate-700 dark:bg-transparent dark:text-slate-200 dark:hover:bg-slate-800"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900/75">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf1ff] text-[#0284c7] dark:bg-sky-500/15 dark:text-sky-300">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0b1f3a] dark:text-white">
                    LinkedIn
                  </h3>
                  <p className="mt-1 truncate font-mono text-xs text-[#4b678f] dark:text-slate-300">
                    {PROFILE.linkedinHandle}
                  </p>
                </div>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d6e3f8] bg-[#f7faff] px-3 py-2 text-xs font-semibold text-[#1e3a5f] hover:border-[#6091ec] hover:text-[#1d4ed8] dark:border-slate-700 dark:bg-transparent dark:text-slate-200 dark:hover:text-blue-400"
                >
                  <span>View Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#d6e3f8] bg-white p-6 shadow-xs shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900/75">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf1ff] text-[#0b1f3a] dark:bg-slate-800 dark:text-slate-200">
                    <Github className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0b1f3a] dark:text-white">
                    GitHub
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#4b678f] dark:text-slate-300">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d6e3f8] bg-[#f7faff] px-3 py-2 text-xs font-semibold text-[#1e3a5f] hover:border-[#6091ec] hover:text-[#1d4ed8] dark:border-slate-700 dark:bg-transparent dark:text-slate-200"
                >
                  <span>Explore Code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-[#dbe7fa] bg-[#f8fbff] py-8 dark:border-slate-800 dark:bg-[#060913]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-[#4b678f] sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
          <p>
            &copy; 2026 {PROFILE.name}. B.Tech Computer Science &amp; Engineering &bull; Bengaluru, India.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-semibold text-[#1e3a8a] hover:text-[#1d4ed8] dark:text-slate-300 dark:hover:text-blue-400"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </footer>
    </CopyToastProvider>
  );
}
