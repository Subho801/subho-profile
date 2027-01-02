"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronRight, Code2, Github, Search, Star } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    name: "Epic Games Freebie Notifier",
    description: "An automated bot to fetch free mystery games beforehand",
    icon: "https://files.catbox.moe/v8hwtz.png",
    stars: 124,
    href: "https://epicmysterygames.com"
  },
  {
    name: "Driplist",
    description: "Calendar to view what airs when via Moctale.",
    icon: "https://files.catbox.moe/arn84n.png",
    stars: 256,
    href: "#"
  },
  {
    name: "Freebies Hub",
    description: "Track free games, key giveaways, community drops and upcoming leaks.",
    icon: "https://files.catbox.moe/rusxk8.png",
    stars: 37,
    href: "/freebies"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 },
};

export function ProjectsWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      className="glass-card rounded-2xl p-6 card-glow"
    >
      {/* Gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />
      
      {/* Bignutty-style blob */}
<div className="relative mb-5 h-[52px] w-[52px]">
  <svg
    viewBox="0 0 76 76"
    className="h-full w-full"
    style={{ fill: "#2f173f" }}
  >
    <path d="M29.475,4.061C33.938,-1.206 42.062,-1.206 46.525,4.061V4.061C48.857,6.814 52.375,8.271 55.97,7.973V7.973C62.851,7.405 68.595,13.149 68.026,20.03V20.03C67.729,23.625 69.187,27.143 71.939,29.475V29.475C77.206,33.938 77.206,42.062 71.939,46.525V46.525C69.187,48.857 67.729,52.375 68.026,55.97V55.97C68.595,62.851 62.851,68.595 55.97,68.026V68.026C52.375,67.729 48.857,69.187 46.525,71.939V71.939C42.062,77.206 33.938,77.206 29.475,71.939V71.939C27.143,69.187 23.625,67.729 20.03,68.026V68.026C13.149,68.595 7.405,62.851 7.973,55.97V55.97C8.271,52.375 6.814,48.857 4.061,46.525V46.525C-1.206,42.062 -1.206,33.938 4.061,29.475V29.475C6.814,27.143 8.271,23.625 7.973,20.03V20.03C7.405,13.149 13.149,7.405 20.03,7.973V7.973C23.625,8.271 27.143,6.814 29.475,4.061V4.061Z" />
  </svg>

  <div className="absolute inset-0 flex items-center justify-center">
    <span
      className="material-symbols-outlined"
      style={{
        color: "#b76cf7",
        fontSize: "30px",
      }}
    >
      package_2
    </span>
  </div>
</div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[26px] leading-none font-semibold">
  {"what i've made"}
</h2>
        <div className="discord-badge" style={{ color: "oklch(0.7 0.15 300)" }}>
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          3 Featured
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-2.5"
      >
        {projects.map((project, index) => (
          <motion.a
            key={index}
            variants={item}
            href={project.href}
            className="group flex items-center justify-between p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.07] border border-white/[0.06] hover:border-white/[0.1] transition-all duration-300 relative overflow-hidden"
          >
            {/* Hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative flex items-center gap-3.5">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden ring-1 ring-white/10 group-hover:ring-purple-400/30 transition-all">
                <Image
  src={project.icon}
  alt={project.name}
  width={44}
  height={44}
  className={
    project.name === "Spotivity"
      ? "w-[32px] h-[32px] m-auto"
      : "w-full h-full object-cover"
  }
/>
                
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground group-hover:text-purple-400 transition-colors duration-300">
                    {project.name}
                  </p>
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Star className="w-3 h-3 fill-current text-amber-400" />
                    {project.stars}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1 group-hover:text-muted-foreground/80 transition-colors">
                  {project.description}
                </p>
              </div>
            </div>
            <ChevronRight className="relative w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 group-hover:text-purple-400 transition-all duration-300" />
          </motion.a>
        ))}
      </motion.div>

      <RepositoryExplorer />
    </motion.div>
  );
}

type Repository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

type SortOrder = "updated" | "stars" | "name";

const GITHUB_PROFILE = "https://github.com/Subho801?tab=repositories";
const PAGE_SIZE = 6;

async function fetchPublicRepositories(signal: AbortSignal): Promise<Repository[]> {
  const repositories = new Map<number, Repository>();
  for (let page = 1; ; page++) {
    const url = new URL("https://api.github.com/users/Subho801/repos");
    url.search = new URLSearchParams({
      type: "owner",
      sort: "updated",
      direction: "desc",
      per_page: "100",
      page: String(page),
    }).toString();
    const response = await fetch(url, {
      signal,
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) {
      throw new Error(response.status === 403 || response.status === 429
        ? "GitHub is temporarily rate limiting requests."
        : "GitHub is temporarily unavailable.");
    }
    const batch: unknown = await response.json();
    if (!Array.isArray(batch)) throw new Error("Unexpected GitHub response.");
    for (const repository of batch as Repository[]) {
      repositories.set(repository.id, repository);
    }
    if (batch.length < 100) break;
  }
  return [...repositories.values()];
}

function RepositoryExplorer() {
  const [expanded, setExpanded] = useState(false);
  const [started, setStarted] = useState(false);
  const [repositories, setRepositories] = useState<Repository[] | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [sort, setSort] = useState<SortOrder>("updated");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    if (!started) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setError("GitHub took too long to respond.");
    }, 15000);
    setError("");
    setRepositories(null);
    fetchPublicRepositories(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setRepositories(data);
      })
      .catch((issue: unknown) => {
        if (!controller.signal.aborted) {
          setError(issue instanceof Error ? issue.message : "Unable to load projects.");
        }
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [started, attempt]);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repository of repositories ?? []) {
      const label = repository.language ?? "Other";
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
    return [...counts.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [repositories]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (repositories ?? [])
      .filter((repository) => {
        const searchable = [
          repository.name.replace(/[-_]/g, " "),
          repository.name,
          repository.description ?? "",
          repository.language ?? "",
          ...(repository.topics ?? []),
        ].join(" ").toLowerCase();
        return (language === "all" || (repository.language ?? "Other") === language)
          && searchable.includes(needle);
      })
      .sort((a, b) => {
        if (sort === "stars") return b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name);
        if (sort === "name") return a.name.localeCompare(b.name);
        return Date.parse(b.updated_at) - Date.parse(a.updated_at) || a.name.localeCompare(b.name);
      });
  }, [repositories, query, language, sort]);

  const selectClass = "min-w-0 w-full rounded-xl border border-white/10 bg-[#161321] px-3 py-2 text-xs text-white/80 outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70";

  function resetFilters() {
    setQuery("");
    setLanguage("all");
    setSort("updated");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="mt-5 border-t border-white/10 pt-4">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="github-projects"
        onClick={() => {
          setStarted(true);
          setExpanded(!expanded);
        }}
        className="group flex w-full items-center gap-3 rounded-xl border border-purple-400/20 bg-purple-500/[0.07] px-3.5 py-3 text-left transition-colors hover:bg-purple-500/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-purple-400/10 text-purple-300">
          <Github className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-white">Explore my GitHub</span>
          <span className="block text-xs text-muted-foreground">
            {repositories ? `${repositories.length} public repositories` : "Browse all public projects"}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 text-purple-300 transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      <section id="github-projects" hidden={!expanded} className="mt-4 space-y-3">
        {started && repositories === null && !error && (
          <p className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-muted-foreground" role="status">
            Loading GitHub projects…
          </p>
        )}

        {error && (
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm">
            <p role="alert" className="text-muted-foreground">{error}</p>
            <button
              type="button"
              className="mt-3 rounded-lg bg-purple-400/15 px-3 py-1.5 font-medium text-purple-300 hover:bg-purple-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70"
              onClick={() => { setError(""); setAttempt((value) => value + 1); }}
            >Retry</button>
          </div>
        )}

        {repositories !== null && (
          <>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-purple-300/70" aria-hidden="true" />
              <input
                type="search"
                aria-label="Search GitHub repositories"
                placeholder="Search projects…"
                value={query}
                onChange={(event) => { setQuery(event.target.value); setVisibleCount(PAGE_SIZE); }}
                className="w-full rounded-xl border border-white/10 bg-black/20 py-2.5 pl-9 pr-3 text-sm placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70"
              />
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <select aria-label="Filter by language" value={language} className={selectClass}
                onChange={(event) => { setLanguage(event.target.value); setVisibleCount(PAGE_SIZE); }}>
                <option value="all">All languages</option>
                {languages.map(([label, count]) => (
                  <option key={label} value={label}>{label} ({count})</option>
                ))}
              </select>
              <select aria-label="Sort repositories" value={sort} className={selectClass}
                onChange={(event) => { setSort(event.target.value as SortOrder); setVisibleCount(PAGE_SIZE); }}>
                <option value="updated">Recently updated</option>
                <option value="stars">Most stars</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span role="status" aria-live="polite">
                {Math.min(visibleCount, filtered.length)} of {filtered.length} projects
              </span>
              {(query || language !== "all" || sort !== "updated") && (
                <button type="button" onClick={resetFilters} className="text-purple-300 hover:text-purple-200 focus-visible:outline-none focus-visible:underline">
                  Reset filters
                </button>
              )}
            </div>

            {filtered.length === 0 && (
              <p className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-muted-foreground">No projects match your filters.</p>
            )}

            <div className="grid gap-2.5">
              {filtered.slice(0, visibleCount).map((repository) => (
                <a
                  key={repository.id}
                  href={repository.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.04] p-3.5 transition-colors hover:border-purple-400/30 hover:bg-purple-400/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-purple-400/10 text-purple-300">
                    <Code2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="break-words text-sm font-semibold text-foreground group-hover:text-purple-300">
                        {repository.name}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground" aria-label={`${repository.stargazers_count} GitHub stars`}>
                        <Star className="size-3 text-amber-400" aria-hidden="true" /> {repository.stargazers_count}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground line-clamp-2">
                      {repository.description || "No description yet"}
                    </span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
                      <span className="rounded-full bg-purple-400/10 px-2 py-0.5 text-purple-300">{repository.language || "Other"}</span>
                      <span>Updated <time dateTime={repository.updated_at}>{new Date(repository.updated_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</time></span>
                      {repository.fork && <span>Fork</span>}
                      {repository.archived && <span>Archived</span>}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-purple-300" aria-hidden="true" />
                </a>
              ))}
            </div>

            {filtered.length > visibleCount && (
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="w-full rounded-xl border border-purple-400/20 bg-purple-400/10 py-2.5 text-sm font-medium text-purple-200 hover:bg-purple-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70"
              >Show more projects ({filtered.length - visibleCount})</button>
            )}
          </>
        )}

        <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 py-1 text-xs text-purple-300 hover:underline focus-visible:outline-none focus-visible:underline">
          View all on GitHub <ArrowUpRight className="size-3" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
