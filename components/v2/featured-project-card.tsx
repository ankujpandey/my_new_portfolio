"use client";

import { useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ExternalLink, Github, Layers } from "lucide-react";

export type ProjectCategory = "Full-Stack" | "Backend" | "Frontend";

export interface FeaturedProject {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: ProjectCategory;
  technologies: string[];
  images?: string[];
  liveUrl?: string;
  githubUrl: string;
}

interface Props {
  project: FeaturedProject;
  isDarkMode: boolean;
  /** Position among projects without screenshots; picks the banner colour. */
  bannerIndex?: number;
}

// Same gradient pattern, different hue per project. Assigned by position so
// neighbouring cards differ and a project keeps its colour across filters.
export const BANNER_GRADIENTS = [
  "from-orange-500 via-rose-500 to-fuchsia-600",
  "from-violet-500 via-indigo-500 to-blue-600",
  "from-emerald-500 via-teal-500 to-cyan-600",
  "from-sky-500 via-blue-500 to-indigo-600",
  "from-amber-400 via-orange-500 to-rose-500",
];

function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (!emblaApi || images.length < 2) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 3500);
    return () => clearInterval(interval);
  }, [emblaApi, images.length]);

  return (
    <div className="embla h-full" ref={emblaRef}>
      <div className="embla__container flex h-full">
        {images.map((img, i) => (
          <div key={img} className="embla__slide relative min-w-full h-full">
            <Image
              src={img}
              alt={`${title} screenshot ${i + 1}`}
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Banner shown for projects without screenshots: gradient + mock window + stack. */
function GradientBanner({ project, gradient }: { project: FeaturedProject; gradient: string }) {
  return (
    <div
      className={`relative h-full w-full bg-gradient-to-br ${
        gradient
      } animate-gradient-x overflow-hidden`}>
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-2xl transition-transform duration-700 group-hover:scale-150" />
      <div className="absolute -bottom-12 -left-8 w-36 h-36 rounded-full bg-black/10 blur-2xl" />
      <div className="absolute inset-0 flex items-center justify-center px-6 pt-10 pb-4">
        <div className="w-full max-w-[85%] rounded-lg bg-white/15 backdrop-blur-sm border border-white/30 shadow-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg]">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/20">
            <span className="w-2.5 h-2.5 rounded-full bg-white/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          </div>
          <div className="px-4 py-4 text-white">
            <p className="font-mono text-xs opacity-80">$ {project.category.toLowerCase()}</p>
            <p className="text-xl font-bold leading-tight mt-1">{project.title}</p>
            <p className="font-mono text-[11px] mt-2 opacity-80 truncate">
              {project.technologies.slice(0, 3).join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedProjectCard({ project, isDarkMode, bannerIndex = 0 }: Props) {
  const hasImages = !!project.images?.length;

  return (
    <article
      className={`group relative h-full flex flex-col rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
        isDarkMode
          ? "bg-slate-800 shadow-lg shadow-black/30 hover:shadow-amber-500/20 ring-1 ring-slate-700 hover:ring-amber-500/50"
          : "bg-white shadow-lg shadow-orange-900/5 hover:shadow-2xl hover:shadow-orange-500/20 ring-1 ring-orange-100 hover:ring-orange-300"
      }`}>
      <div className="relative h-48 sm:h-52 overflow-hidden">
        {hasImages ? (
          <ImageCarousel images={project.images!} title={project.title} />
        ) : (
          <GradientBanner project={project} gradient={BANNER_GRADIENTS[bannerIndex % BANNER_GRADIENTS.length]} />
        )}
        <span
          className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
            isDarkMode ? "bg-slate-900/70 text-amber-300" : "bg-white/85 text-orange-700"
          }`}>
          <Layers className="h-3 w-3" />
          {project.category}
        </span>
      </div>

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <h3
          className={`text-lg sm:text-xl font-bold ${
            isDarkMode ? "text-white" : "text-slate-800"
          }`}>
          {project.title}
        </h3>
        <p
          className={`text-sm font-medium mt-0.5 ${
            isDarkMode ? "text-amber-400" : "text-orange-600"
          }`}>
          {project.tagline}
        </p>
        <p
          className={`mt-3 text-sm leading-relaxed ${
            isDarkMode ? "text-slate-300" : "text-slate-600"
          }`}>
          {project.description}
        </p>

        <ul className="mt-3 space-y-1.5">
          {project.highlights.map(h => (
            <li
              key={h}
              className={`flex gap-2 text-xs sm:text-sm ${
                isDarkMode ? "text-slate-400" : "text-slate-500"
              }`}>
              <span
                className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                  isDarkMode ? "bg-amber-400" : "bg-orange-500"
                }`}
              />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.technologies.map(tech => (
            <span
              key={tech}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                isDarkMode ? "bg-slate-700 text-slate-300" : "bg-orange-50 text-orange-700"
              }`}>
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5 flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:shadow-lg hover:brightness-110 ${
                isDarkMode
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-orange-600 to-rose-600"
              }`}>
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source code on GitHub`}
            className={`${
              project.liveUrl ? "" : "flex-1"
            } inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
              isDarkMode
                ? "border-slate-600 text-slate-200 hover:bg-slate-700"
                : "border-orange-200 text-slate-700 hover:bg-orange-50"
            }`}>
            <Github className="h-4 w-4" />
            {project.liveUrl ? "" : "View Source"}
          </a>
        </div>
      </div>
    </article>
  );
}
