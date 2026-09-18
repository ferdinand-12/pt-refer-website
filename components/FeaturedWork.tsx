"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getAllLocalizedProjects } from "@/data/projects";
import ProjectGlyph from "./ProjectGlyph";
import Reveal from "./Reveal";

const TRANSITION_DURATION = 0.45;
const TOTAL_SLIDES = 2;

function ProjectVisual({
  heroImage,
  title,
  seed,
  priority = false,
}: {
  heroImage?: string;
  title: string;
  seed: number;
  priority?: boolean;
}) {
  if (heroImage) {
    return (
      <Image
        src={heroImage}
        alt={title}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 55vw"
      />
    );
  }
  return <ProjectGlyph seed={seed} className="w-full h-full" />;
}

function ComingSoonVisual() {
  return (
    <div className="relative w-full h-full min-h-[260px] md:min-h-[360px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-dark-surface-2 via-deep-black to-dark-surface-2 overflow-hidden select-none">
      {/* Subtle radial ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-refer-yellow/12 via-transparent to-transparent blur-2xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#f5f3ee_1px,transparent_1px),linear-gradient(to_bottom,#f5f3ee_1px,transparent_1px)] bg-[size:28px_28px]" />

      {/* Decorative centerpiece */}
      <div className="relative flex flex-col items-center gap-4 text-center z-10">
        <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl border border-refer-yellow/30 bg-refer-yellow/10 shadow-[0_0_35px_-5px_rgba(245,197,66,0.3)]">
          <Sparkles className="text-refer-yellow animate-pulse" size={36} strokeWidth={1.5} />
          <div
            className="absolute inset-[-5px] rounded-2xl border border-refer-yellow/20 animate-spin"
            style={{ animationDuration: "14s" }}
          />
        </div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-warm-white/45 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-refer-yellow/80" />
          <span>Pt.ReFer &bull; Future Collaboration</span>
        </div>
      </div>
    </div>
  );
}

export default function WorkShowcase() {
  const { language, t } = useLanguage();
  const projects = getAllLocalizedProjects(language);
  const adaruProject = projects[0];

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (idx: number, dir: 1 | -1 = 1) => {
      setDirection(dir);
      setActiveIdx((idx + TOTAL_SLIDES) % TOTAL_SLIDES);
    },
    []
  );

  const prev = useCallback(() => goTo(activeIdx - 1, -1), [activeIdx, goTo]);
  const next = useCallback(() => goTo(activeIdx + 1, 1), [activeIdx, goTo]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0,
    }),
  };

  const isComingSoon = activeIdx === 1;

  return (
    <section id="work" className="section-pad bg-dark-surface">
      <div className="container-max">
        {/* Header */}
        <Reveal className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-lg">
            <p className="eyebrow text-refer-yellow mb-3">{t.work.eyebrow}</p>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-semibold text-warm-white leading-tight">
              {t.work.titlePrefix}
              <span className="text-refer-yellow">{t.work.titleHighlight}</span>
            </h2>
            <p className="text-muted-gray mt-3 text-sm leading-relaxed max-w-sm">
              {t.work.description}
            </p>
          </div>

          {/* Counter + Controls (desktop) */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              type="button"
              aria-label={t.work.prevProject}
              onClick={prev}
              className="w-10 h-10 rounded-[12px] border border-warm-white/15 flex items-center justify-center text-warm-white/70 hover:text-refer-yellow hover:border-refer-yellow/40 transition-colors focus-visible:outline-2 focus-visible:outline-refer-yellow"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm text-warm-white/50 tabular-nums min-w-[3rem] text-center">
              {String(activeIdx + 1).padStart(2, "0")} / {String(TOTAL_SLIDES).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label={t.work.nextProject}
              onClick={next}
              className="w-10 h-10 rounded-[12px] border border-warm-white/15 flex items-center justify-center text-warm-white/70 hover:text-refer-yellow hover:border-refer-yellow/40 transition-colors focus-visible:outline-2 focus-visible:outline-refer-yellow"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>

        {/* Main Showcase Panel */}
        <div className="relative rounded-[20px] overflow-hidden bg-deep-black border border-warm-white/10 mb-5">
          <AnimatePresence mode="wait" custom={direction}>
            {!isComingSoon && adaruProject ? (
              <motion.div
                key={adaruProject.slug}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: TRANSITION_DURATION, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="grid md:grid-cols-[55%_1fr]"
              >
                {/* Visual */}
                <div
                  className="relative aspect-[16/10] md:aspect-auto md:min-h-[360px] overflow-hidden bg-dark-surface-2"
                  onTouchStart={(e) => {
                    touchStartX.current = e.touches[0].clientX;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null) return;
                    const diff = touchStartX.current - e.changedTouches[0].clientX;
                    if (Math.abs(diff) > 50) {
                      if (diff > 0) {
                        next();
                      } else {
                        prev();
                      }
                    }
                    touchStartX.current = null;
                  }}
                >
                  <ProjectVisual
                    heroImage={adaruProject.heroImage}
                    title={adaruProject.title}
                    seed={Number(adaruProject.accent)}
                    priority
                  />
                  {/* Status badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center rounded-[10px] text-xs font-medium px-3 py-1.5 backdrop-blur-sm bg-refer-yellow/20 text-refer-yellow border border-refer-yellow/30">
                      {adaruProject.status}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <p className="eyebrow text-muted-gray mb-2">{adaruProject.category}</p>
                  <h3 className="font-heading text-xl md:text-2xl lg:text-3xl text-warm-white mb-3 leading-tight">
                    {adaruProject.title}
                  </h3>
                  <p className="text-muted-gray text-sm leading-relaxed mb-6">
                    {adaruProject.description}
                  </p>

                  {/* Tech stack */}
                  <div className="mb-6">
                    <p className="text-[11px] text-warm-white/35 uppercase tracking-widest mb-2">
                      {t.work.technologyLabel}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {adaruProject.technology.map((tech) => (
                        <li
                          key={tech}
                          className="text-xs text-warm-white/65 border border-warm-white/12 rounded-[8px] px-2.5 py-1"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/projects/${adaruProject.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-refer-yellow hover:text-refer-yellow-dim transition-colors group w-fit"
                  >
                    {t.work.viewProject}
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="coming-soon"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: TRANSITION_DURATION, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="grid md:grid-cols-[55%_1fr]"
              >
                {/* Visual */}
                <div
                  className="relative aspect-[16/10] md:aspect-auto md:min-h-[360px] overflow-hidden bg-dark-surface-2"
                  onTouchStart={(e) => {
                    touchStartX.current = e.touches[0].clientX;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null) return;
                    const diff = touchStartX.current - e.changedTouches[0].clientX;
                    if (Math.abs(diff) > 50) {
                      if (diff > 0) {
                        next();
                      } else {
                        prev();
                      }
                    }
                    touchStartX.current = null;
                  }}
                >
                  <ComingSoonVisual />
                  {/* Status badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 rounded-[10px] text-xs font-medium px-3 py-1.5 backdrop-blur-sm bg-refer-yellow/15 text-refer-yellow border border-refer-yellow/30">
                      <Sparkles size={12} className="text-refer-yellow" />
                      {t.work.comingSoonBadge}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <p className="eyebrow text-refer-yellow mb-2">{t.work.comingSoonCategory}</p>
                  <h3 className="font-heading text-xl md:text-2xl lg:text-3xl text-warm-white mb-3 leading-tight">
                    {t.work.comingSoonTitle}
                  </h3>
                  <p className="text-muted-gray text-sm leading-relaxed mb-6">
                    {t.work.comingSoonDescription}
                  </p>

                  {/* Supporting quote block */}
                  <div className="mb-6 p-3.5 rounded-[12px] bg-dark-surface border border-warm-white/10 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-refer-yellow animate-pulse shrink-0" />
                    <p className="text-xs md:text-sm font-medium text-warm-white/90">
                      {t.work.comingSoonSubtext}
                    </p>
                  </div>

                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-[12px] bg-refer-yellow px-5 py-2.5 text-sm font-medium text-deep-black hover:bg-refer-yellow-dim transition-colors group w-fit"
                  >
                    {t.work.comingSoonCta}
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Counter + Nav */}
        <div className="flex sm:hidden items-center justify-between mb-5 px-1">
          <button
            type="button"
            aria-label={t.work.prevProject}
            onClick={prev}
            className="w-10 h-10 rounded-[12px] border border-warm-white/15 flex items-center justify-center text-warm-white/70 hover:text-refer-yellow hover:border-refer-yellow/40 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm text-warm-white/50 tabular-nums">
            {String(activeIdx + 1).padStart(2, "0")} / {String(TOTAL_SLIDES).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label={t.work.nextProject}
            onClick={next}
            className="w-10 h-10 rounded-[12px] border border-warm-white/15 flex items-center justify-center text-warm-white/70 hover:text-refer-yellow hover:border-refer-yellow/40 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Thumbnail Navigation Strip (2 tabs) */}
        <div
          className="flex gap-3 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          role="tablist"
          aria-label={t.work.tabListAria}
        >
          {/* Tab 1: Adaru Property */}
          {adaruProject && (
            <button
              type="button"
              role="tab"
              aria-selected={activeIdx === 0}
              aria-label={`${t.work.viewProject} ${adaruProject.title}`}
              onClick={() => goTo(0, activeIdx === 0 ? 1 : -1)}
              className={`relative flex-shrink-0 rounded-[12px] overflow-hidden transition-all duration-300 focus-visible:outline-2 focus-visible:outline-refer-yellow ${
                activeIdx === 0
                  ? "ring-2 ring-refer-yellow ring-offset-2 ring-offset-dark-surface opacity-100 scale-100"
                  : "ring-1 ring-warm-white/12 opacity-50 hover:opacity-75 hover:ring-warm-white/25 hover:scale-[1.03]"
              }`}
              style={{ width: 110, height: 74 }}
            >
              {activeIdx === 0 && (
                <span
                  className="absolute inset-0 pointer-events-none rounded-[12px]"
                  style={{
                    boxShadow: "0 0 16px 2px rgba(245,197,66,0.25)",
                  }}
                  aria-hidden="true"
                />
              )}
              <div className="relative w-full h-full">
                {adaruProject.thumbnail ? (
                  <Image
                    src={adaruProject.thumbnail}
                    alt={adaruProject.title}
                    fill
                    className="object-cover"
                    sizes="110px"
                  />
                ) : (
                  <ProjectGlyph seed={1} className="w-full h-full" />
                )}
              </div>
              <div className="absolute bottom-0 inset-x-0 px-2 py-1.5 bg-gradient-to-t from-deep-black/95 to-transparent">
                <p className="text-[10px] text-warm-white/90 font-medium truncate text-left leading-tight">
                  {adaruProject.shortTitle}
                </p>
              </div>
            </button>
          )}

          {/* Tab 2: Coming Soon */}
          <button
            type="button"
            role="tab"
            aria-selected={activeIdx === 1}
            aria-label={t.work.comingSoonTab}
            onClick={() => goTo(1, 1)}
            className={`relative flex-shrink-0 rounded-[12px] overflow-hidden transition-all duration-300 focus-visible:outline-2 focus-visible:outline-refer-yellow flex flex-col justify-between p-2.5 bg-dark-surface-2 ${
              activeIdx === 1
                ? "ring-2 ring-refer-yellow ring-offset-2 ring-offset-dark-surface opacity-100 scale-100 border border-refer-yellow/40"
                : "ring-1 ring-warm-white/12 opacity-50 hover:opacity-75 hover:ring-warm-white/25 hover:scale-[1.03]"
            }`}
            style={{ width: 110, height: 74 }}
          >
            {activeIdx === 1 && (
              <span
                className="absolute inset-0 pointer-events-none rounded-[12px]"
                style={{
                  boxShadow: "0 0 16px 2px rgba(245,197,66,0.25)",
                }}
                aria-hidden="true"
              />
            )}
            <div className="flex items-center justify-between">
              <Sparkles size={14} className="text-refer-yellow" />
              <span className="text-[9px] text-refer-yellow/80 font-mono font-semibold">02</span>
            </div>
            <p className="text-[10px] text-warm-white/90 font-medium text-left leading-tight">
              {t.work.comingSoonTab}
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
