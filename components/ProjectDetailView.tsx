"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectBySlug, getAdjacentProjects } from "@/data/projects";
import ProjectGlyph from "@/components/ProjectGlyph";

export default function ProjectDetailView({ slug }: { slug: string }) {
  const { language, t } = useLanguage();
  const project = getProjectBySlug(slug, language);

  if (!project) return null;

  const seed = Number(project.accent);
  const { prev, next } = getAdjacentProjects(slug, language);

  return (
    <main className="bg-deep-black min-h-screen">
      {/* Hero */}
      <section className="pt-[120px] md:pt-[160px] pb-12 md:pb-20">
        <div className="container-max">
          {/* Breadcrumb */}
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-warm-white/50 hover:text-refer-yellow transition-colors mb-10"
          >
            <ArrowLeft size={15} />
            {t.projectDetail.backToWork}
          </Link>

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span
              className={`inline-flex items-center rounded-[10px] text-xs font-medium px-3 py-1.5 ${
                project.isReal
                  ? "bg-refer-yellow/15 text-refer-yellow border border-refer-yellow/30"
                  : "border border-warm-white/15 text-warm-white/60"
              }`}
            >
              {project.status}
            </span>
            <span className="text-xs text-muted-gray">{project.category}</span>
            {project.platform && (
              <span className="text-xs text-muted-gray border border-warm-white/10 rounded-[8px] px-2.5 py-1">
                {project.platform}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="font-heading text-balance text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-warm-white max-w-3xl mb-6 leading-tight">
            {project.title}
          </h1>

          {/* Description */}
          <p className="text-warm-white/70 text-base md:text-lg leading-relaxed max-w-2xl mb-8">
            {project.description}
          </p>

          {/* Tech tags */}
          <ul className="flex flex-wrap gap-2 mb-4">
            {project.technology.map((tech) => (
              <li
                key={tech}
                className="text-xs text-warm-white/60 border border-warm-white/12 rounded-[10px] px-3 py-1.5"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hero Visual */}
      <div className="container-max pb-16 md:pb-24">
        <div className="relative rounded-[20px] overflow-hidden aspect-[16/9] bg-dark-surface-2">
          {project.heroImage ? (
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1280px"
              priority
            />
          ) : (
            <ProjectGlyph seed={seed} className="w-full h-full" />
          )}
        </div>
      </div>

      {/* Concept Notice */}
      {!project.isReal && (
        <div className="container-max pb-12 md:pb-16">
          <p className="text-sm text-warm-white/65 border border-refer-yellow/20 bg-refer-yellow/5 rounded-[14px] px-5 py-4 max-w-2xl">
            {t.projectDetail.conceptNotice}
          </p>
        </div>
      )}

      {/* Project Overview */}
      <section className="border-t border-warm-white/8 py-16 md:py-24">
        <div className="container-max">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16">
            <div className="md:col-span-4 lg:col-span-3">
              <p className="eyebrow text-refer-yellow mb-8">
                {t.projectDetail.overviewEyebrow}
              </p>
              <dl className="flex flex-col gap-6">
                {project.client && (
                  <div>
                    <dt className="text-[11px] text-warm-white/35 uppercase tracking-widest mb-1.5">
                      {t.projectDetail.clientLabel}
                    </dt>
                    <dd className="text-warm-white/85 text-sm">{project.client}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[11px] text-warm-white/35 uppercase tracking-widest mb-1.5">
                    {t.projectDetail.typeLabel}
                  </dt>
                  <dd className="text-warm-white/85 text-sm">{project.category}</dd>
                </div>
                {project.platform && (
                  <div>
                    <dt className="text-[11px] text-warm-white/35 uppercase tracking-widest mb-1.5">
                      {t.projectDetail.platformLabel}
                    </dt>
                    <dd className="text-warm-white/85 text-sm">{project.platform}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[11px] text-warm-white/35 uppercase tracking-widest mb-1.5">
                    {t.projectDetail.statusLabel}
                  </dt>
                  <dd className="text-sm">
                    <span
                      className={`inline-flex items-center rounded-[8px] px-2.5 py-1 text-xs font-medium ${
                        project.isReal
                          ? "bg-refer-yellow/15 text-refer-yellow"
                          : "text-warm-white/60 border border-warm-white/15"
                      }`}
                    >
                      {project.status}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="md:col-span-8 lg:col-span-9 flex flex-col gap-12">
              {/* Problem */}
              {project.problem && (
                <div>
                  <p className="eyebrow text-muted-gray mb-5">
                    {t.projectDetail.problemEyebrow}
                  </p>
                  <p className="text-warm-white/80 text-base md:text-lg leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              )}

              {/* Solution */}
              {project.solution && (
                <div>
                  <p className="eyebrow text-muted-gray mb-5">
                    {t.projectDetail.solutionEyebrow}
                  </p>
                  <p className="text-warm-white/80 text-base md:text-lg leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      {project.keyFeatures && project.keyFeatures.length > 0 && (
        <section className="border-t border-warm-white/8 py-16 md:py-24">
          <div className="container-max">
            <p className="eyebrow text-refer-yellow mb-4">
              {t.projectDetail.keyFeaturesEyebrow}
            </p>
            <h2 className="font-heading text-2xl md:text-3xl text-warm-white mb-10 max-w-xl">
              {t.projectDetail.keyFeaturesTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {project.keyFeatures.map((feature) => (
                <div
                  key={feature.name}
                  className="rounded-[14px] border border-warm-white/8 bg-dark-surface p-6 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-sm md:text-base text-warm-white font-medium leading-snug">
                      {feature.name}
                    </h3>
                    {feature.planned ? (
                      <span className="flex-shrink-0 inline-flex items-center gap-1 text-[10px] text-warm-white/40 border border-warm-white/12 rounded-[6px] px-2 py-1 whitespace-nowrap">
                        <Clock size={10} />
                        {t.projectDetail.plannedBadge}
                      </span>
                    ) : (
                      <CheckCircle
                        size={16}
                        className="flex-shrink-0 text-refer-yellow mt-0.5"
                      />
                    )}
                  </div>
                  <p className="text-xs text-muted-gray leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Screenshots */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section className="border-t border-warm-white/8 py-16 md:py-24">
          <div className="container-max">
            <p className="eyebrow text-refer-yellow mb-4">
              {t.projectDetail.screenshotsEyebrow}
            </p>
            <h2 className="font-heading text-2xl md:text-3xl text-warm-white mb-10">
              {t.projectDetail.screenshotsTitle}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {project.screenshots.map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-[9/16] rounded-[14px] overflow-hidden bg-dark-surface-2 border border-warm-white/8"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technology Stack */}
      <section className="border-t border-warm-white/8 py-16 md:py-24">
        <div className="container-max">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4 lg:col-span-3">
              <p className="eyebrow text-refer-yellow mb-4">
                {t.projectDetail.techStackEyebrow}
              </p>
              <p className="text-muted-gray text-sm leading-relaxed">
                {t.projectDetail.techStackDescription}
              </p>
            </div>
            <div className="md:col-span-8 lg:col-span-9">
              <ul className="divide-y divide-warm-white/8">
                {project.technology.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
                  >
                    <span className="text-warm-white/85 text-sm md:text-base">
                      {tech}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-refer-yellow/60 flex-shrink-0" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      {(prev || next) && (
        <section className="border-t border-warm-white/8 py-12 md:py-16">
          <div className="container-max">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              {prev ? (
                <Link
                  href={`/projects/${prev.slug}`}
                  className="group flex items-center gap-3 rounded-[14px] border border-warm-white/10 bg-dark-surface hover:border-refer-yellow/30 transition-colors px-6 py-4 flex-1 max-w-xs"
                >
                  <ArrowLeft
                    size={18}
                    className="text-warm-white/40 group-hover:text-refer-yellow transition-colors flex-shrink-0"
                  />
                  <div>
                    <p className="text-[11px] text-warm-white/35 uppercase tracking-widest mb-1">
                      {t.projectDetail.previous}
                    </p>
                    <p className="text-sm text-warm-white/80 group-hover:text-warm-white transition-colors font-medium">
                      {prev.shortTitle}
                    </p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/projects/${next.slug}`}
                  className="group flex items-center gap-3 rounded-[14px] border border-warm-white/10 bg-dark-surface hover:border-refer-yellow/30 transition-colors px-6 py-4 flex-1 max-w-xs ml-auto text-right"
                >
                  <div className="flex-1">
                    <p className="text-[11px] text-warm-white/35 uppercase tracking-widest mb-1">
                      {t.projectDetail.next}
                    </p>
                    <p className="text-sm text-warm-white/80 group-hover:text-warm-white transition-colors font-medium">
                      {next.shortTitle}
                    </p>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-warm-white/40 group-hover:text-refer-yellow transition-colors flex-shrink-0"
                  />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
