"use client";

import { ExternalLink, Github, Star } from "lucide-react";
import type { GithubRepo } from "@/lib/github";
import { GITHUB_USERNAME } from "@/lib/github";
import { Reveal } from "./reveal";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  CSS: "#563d7c",
  HTML: "#e34c26",
  "Jupyter Notebook": "#DA5B0B",
  Java: "#b07219",
};

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 30) return `${Math.max(days, 1)}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function prettyName(name: string) {
  return name.replace(/[-_]/g, " ");
}

interface Props {
  repos: GithubRepo[];
  isDarkMode: boolean;
}

export function GithubRepos({ repos, isDarkMode }: Props) {
  return (
    <div className="mt-16 sm:mt-20">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <h3
              className={`text-2xl sm:text-3xl font-bold ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}>
              More on GitHub
            </h3>
            <p className={`mt-1 text-sm ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
              Pulled live from my GitHub profile and updated automatically.
            </p>
          </div>
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-semibold ${
              isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-orange-600 hover:text-orange-700"
            }`}>
            <Github className="h-4 w-4" /> View all repositories →
          </a>
        </div>
      </Reveal>

      {repos.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, i) => (
            <Reveal key={repo.name} delay={(i % 3) * 100}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group h-full flex flex-col rounded-xl p-5 ring-1 transition-all duration-300 hover:-translate-y-1 ${
                  isDarkMode
                    ? "bg-slate-800/80 ring-slate-700 hover:ring-amber-500/60 hover:bg-slate-800"
                    : "bg-white/80 ring-orange-100 hover:ring-orange-300 hover:shadow-lg hover:shadow-orange-500/10"
                }`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Github
                      className={`h-4 w-4 flex-shrink-0 ${
                        isDarkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    />
                    <span
                      className={`font-semibold capitalize truncate ${
                        isDarkMode
                          ? "text-white group-hover:text-amber-400"
                          : "text-slate-800 group-hover:text-orange-600"
                      }`}>
                      {prettyName(repo.name)}
                    </span>
                  </div>
                  {repo.homepage && (
                    <ExternalLink
                      className={`h-4 w-4 flex-shrink-0 ${
                        isDarkMode ? "text-amber-400" : "text-orange-500"
                      }`}
                      aria-label="Has live demo"
                    />
                  )}
                </div>
                <p
                  className={`mt-2 text-sm line-clamp-2 flex-1 ${
                    isDarkMode ? "text-slate-400" : "text-slate-500"
                  }`}>
                  {repo.description ?? "Source code on GitHub."}
                </p>
                <div
                  className={`mt-4 flex items-center gap-4 text-xs ${
                    isDarkMode ? "text-slate-400" : "text-slate-500"
                  }`}>
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: LANGUAGE_COLORS[repo.language] ?? "#94a3b8" }}
                      />
                      {repo.language}
                    </span>
                  )}
                  {repo.stars > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stars}
                    </span>
                  )}
                  {/* Relative time differs between the cached server render and the visitor's clock. */}
                  <span className="ml-auto" suppressHydrationWarning>
                    Updated {timeAgo(repo.pushedAt)}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      )}

    </div>
  );
}
