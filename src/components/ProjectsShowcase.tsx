"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Code2, Globe, Search } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "AI & Agents", "EdTech & Campus", "Full-Stack Systems"];

export function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = activeFilter === "All" || project.category === activeFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.stack.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, query]);

  const featuredProjects = filtered.filter((p) => p.featured);
  const catalogProjects = filtered.filter((p) => !p.featured);

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#d6e3f8] bg-white p-4 shadow-sm shadow-blue-950/5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const count =
              filter === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === filter).length;
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-[#1e3a8a] text-white shadow-sm dark:bg-blue-600"
                    : "bg-[#eef4ff] text-[#355075] hover:bg-[#dfeafe] hover:text-[#0b1f3a] dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#4b678f] dark:bg-slate-900 dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6482ad]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack or project..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-[#d6e3f8] bg-[#f7faff] py-2 pl-9 pr-3 text-sm text-[#0f2342] placeholder:text-[#6e86aa] focus:border-[#1d4ed8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
          />
        </div>
      </div>

      {/* Featured Row */}
      {featuredProjects.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#c3d7f7] bg-gradient-to-b from-white to-[#f2f7ff] p-6 shadow-sm shadow-blue-950/5 transition-all duration-200 hover:-translate-y-1 hover:border-[#6091ec] hover:shadow-xl hover:shadow-blue-950/10 dark:border-blue-500/25 dark:from-slate-900 dark:to-[#0c1428] dark:hover:border-blue-400/50"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1e40af] dark:text-blue-400">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#5c7494] dark:text-slate-400">
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#0b1f3a] dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400">
                  {project.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#3b5270] dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#d6e3f8] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#1e3a5f] dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#dde8fa] pt-4 dark:border-slate-800">
                <span className="truncate font-mono text-xs text-[#5c7494] dark:text-slate-400">
                  {project.domainLabel}
                </span>
                <div className="flex items-center gap-2">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d6e3f8] bg-white text-[#1e3a5f] transition-colors hover:border-[#6091ec] hover:text-[#1d4ed8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
                    >
                      <Code2 className="h-4 w-4" />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#1e3a8a] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8] dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <span>Launch</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {/* Full Vercel & GitHub Catalog Grid */}
      {catalogProjects.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {catalogProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#d6e3f8] bg-white p-5 shadow-xs shadow-blue-950/5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7ca3ef] hover:shadow-lg hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-blue-500/40"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#355075] dark:text-slate-400">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#5c7494] dark:text-slate-400">
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#0b1f3a] group-hover:text-[#1d4ed8] dark:text-white dark:group-hover:text-blue-400">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#4b678f] dark:text-slate-400">
                  {project.tagline}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3b5270] dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#eff5ff] px-2 py-0.5 font-mono text-[11px] text-[#1e3a5f] dark:bg-slate-800/90 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#ebf2fd] pt-3.5 dark:border-slate-800">
                <span className="truncate font-mono text-[11px] text-[#6482ad]">
                  {project.domainLabel}
                </span>
                <div className="flex items-center gap-2">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#d6e3f8] bg-[#f8fbff] px-2.5 py-1 text-xs font-semibold text-[#1e3a5f] transition-colors hover:border-[#7ca3ef] hover:text-[#1d4ed8] dark:border-slate-700 dark:bg-transparent dark:text-slate-300 dark:hover:text-white"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#eaf1ff] px-2.5 py-1 text-xs font-semibold text-[#1e40af] transition-colors hover:bg-[#1e3a8a] hover:text-white dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-600 dark:hover:text-white"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#bdd2f5] bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/40">
          <p className="text-sm font-medium text-[#3b5270] dark:text-slate-300">
            No projects match &ldquo;{query}&rdquo;. Try clearing your filter.
          </p>
        </div>
      ) : null}
    </div>
  );
}
