"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Lock,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";
import profilePhoto from "@/assets/profile.jpg";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { FloatingDock } from "@/components/FloatingDock";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { PortraitLightbox } from "@/components/PortraitLightbox";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { SpotlightCard } from "@/components/SpotlightCard";
import { StackShowcase } from "@/components/StackShowcase";

export function PortfolioView() {
  const { locale, profile, copy } = useLanguage();

  const cvHref = locale === "en" ? "/cv/?lang=en" : "/cv";

  const navLinks = [
    { href: "#proyectos", label: copy.nav.projects },
    { href: "#experiencia", label: copy.nav.experience },
    { href: "#stack", label: copy.nav.stack },
    { href: "#formacion", label: copy.nav.education },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-zinc-950 text-zinc-100">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-zinc-950 focus:shadow-xl"
      >
        {copy.nav.skipToContent}
      </a>

      {/* Subtle architectural dot-grid + radial glow */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-15%,rgba(6,182,212,0.13),transparent_70%)]"
      />

      {/* Scroll-aware Header with shared-element sliding pill, language toggle & progress hairline */}
      <SiteHeader />

      <main
        id="contenido"
        tabIndex={-1}
        className="relative mx-auto max-w-6xl px-5 focus:outline-none sm:px-8"
      >
        {/* Hero */}
        <section
          id="inicio"
          className="scroll-mt-20 border-b border-zinc-800/80 py-10 sm:py-20 lg:py-28"
        >
          <div className="flex flex-col-reverse items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center lg:gap-12">
            <div className="max-w-3xl">
              <div
                style={{ animationDelay: "0ms" }}
                className="hero-enter surface-card mb-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 text-xs text-zinc-300 sm:mb-6 sm:rounded-full"
              >
                <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/50 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                  </span>
                  <span>{copy.hero.badge}</span>
                </span>
                <span
                  className="hidden text-zinc-600 sm:inline"
                  aria-hidden="true"
                >
                  |
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <MapPin
                    className="h-3.5 w-3.5 text-cyan-400"
                    aria-hidden="true"
                  />
                  {profile.location}
                </span>
              </div>

              <h1
                style={{ animationDelay: "50ms" }}
                className="hero-enter text-3xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              >
                {profile.fullName}
              </h1>

              <p
                style={{ animationDelay: "100ms" }}
                className="hero-enter mt-3 font-mono text-sm font-medium text-cyan-400 sm:mt-4 sm:text-base"
              >
                {profile.headline}
              </p>

              <p
                style={{ animationDelay: "150ms" }}
                className="hero-enter mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-6 sm:text-lg"
              >
                {profile.summary}
              </p>

              <div
                style={{ animationDelay: "200ms" }}
                className="hero-enter mt-7 flex flex-wrap items-center gap-2.5 sm:mt-9 sm:gap-3.5"
              >
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-cyan-400 active:scale-[0.97]"
                >
                  <span>{copy.hero.ctaProjects}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card inline-flex items-center gap-2 rounded-lg border border-zinc-700/90 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-zinc-500 hover:bg-zinc-800 active:scale-[0.97]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{copy.hero.ctaGithub}</span>
                </a>

                <Link
                  href={cvHref}
                  className="surface-card inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-cyan-500/50 hover:text-cyan-200 active:scale-[0.97]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.hero.ctaCv}</span>
                </Link>
              </div>
            </div>

            {/* FLIP Shared-Element Portrait Lightbox */}
            <PortraitLightbox
              src={profilePhoto}
              alt={profile.fullName}
              caption={profile.fullName}
              subcaption={profile.headline}
            />
          </div>

          {/* Mobile quick section links */}
          <nav
            aria-label={copy.nav.mobileAriaLabel}
            style={{ animationDelay: "220ms" }}
            className="hero-enter mt-8 flex flex-wrap gap-2 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="surface-card rounded-md border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-xs text-zinc-300 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-zinc-700 hover:text-white active:scale-[0.97]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </section>

        {/* Proyectos y Casos de Estudio */}
        <section
          id="proyectos"
          className="scroll-mt-20 border-b border-zinc-800/80 py-12 sm:py-20"
        >
          <Reveal className="mb-10 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-400 uppercase tabular-nums">
              <span className="text-zinc-400" aria-hidden="true">
                01 /
              </span>
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.projects.kicker}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
              {copy.projects.title}
            </h2>
            <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
              {copy.projects.subtitle}
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {profile.projects.map((project, index) => (
              <Reveal key={index} delay={index * 65} className="h-full">
                <SpotlightCard
                  as="article"
                  className="flex h-full flex-col rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors duration-200 hover:border-cyan-500/35 hover:bg-zinc-900/70"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                      {project.kind === "tooling" ? (
                        <Terminal
                          className="h-3.5 w-3.5 text-cyan-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Code2
                          className="h-3.5 w-3.5 text-cyan-400"
                          aria-hidden="true"
                        />
                      )}
                      <span>{project.category}</span>
                    </span>

                    {project.isPrivate && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700/80 bg-zinc-800/70 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                        <Lock
                          className="h-3 w-3 text-zinc-400"
                          aria-hidden="true"
                        />
                        <span>{copy.projects.privateBadge}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-zinc-100 transition-colors duration-200 [@media(hover:hover)]:group-hover:text-cyan-200">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {(project.repoUrl || project.demoUrl) && (
                    <div className="mt-5 flex items-center gap-4 border-t border-zinc-800/80 pt-4 text-xs font-medium">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-300 transition-all duration-150 hover:text-cyan-300 active:scale-[0.97]"
                        >
                          <span>{copy.projects.repoLink}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-cyan-300 transition-all duration-150 hover:text-cyan-200 active:scale-[0.97]"
                        >
                          <span>{copy.projects.demoLink}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Experiencia Profesional */}
        <section
          id="experiencia"
          className="scroll-mt-20 border-b border-zinc-800/80 py-12 sm:py-20"
        >
          <Reveal className="mb-10 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-400 uppercase tabular-nums">
              <span className="text-zinc-400" aria-hidden="true">
                02 /
              </span>
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.experience.kicker}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
              {copy.experience.title}
            </h2>
          </Reveal>

          <ol className="relative space-y-8 pl-5 sm:space-y-10 sm:pl-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 bottom-0 left-0 w-px bg-gradient-to-b from-cyan-500/45 via-zinc-800 to-zinc-800/20"
            />
            {profile.experience.map((item, index) => (
              <li key={index} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[25.5px] flex h-3 w-3 items-center justify-center rounded-full border-2 sm:-left-[37.5px] ${
                    item.current
                      ? "border-cyan-400 bg-cyan-400/25 shadow-[0_0_0_4px_rgba(34,211,238,0.1)]"
                      : "border-zinc-600 bg-zinc-950"
                  }`}
                >
                  {item.current && (
                    <span className="h-1 w-1 rounded-full bg-cyan-300" />
                  )}
                </span>

                <Reveal delay={index * 80}>
                  <SpotlightCard className="rounded-xl border border-zinc-800/80 bg-zinc-900/35 p-4 transition-colors duration-200 hover:border-zinc-700/90 hover:bg-zinc-900/55 sm:p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-zinc-100">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-400">
                          <span className="font-medium text-zinc-300">
                            {item.department}
                          </span>
                          <span
                            className="mx-1.5 text-zinc-600"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <span>{item.organization}</span>
                        </p>
                      </div>

                      <span
                        className={`inline-flex w-fit shrink-0 items-center rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums ${
                          item.current
                            ? "border-cyan-500/35 bg-cyan-500/10 text-cyan-300"
                            : "border-zinc-800 bg-zinc-950/70 text-zinc-400"
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300/90">
                      {item.highlights.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500/70"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Stack Técnico — Shared-Element tabs + Blur-Crossfade */}
        <section
          id="stack"
          className="scroll-mt-20 border-b border-zinc-800/80 py-12 sm:py-20"
        >
          <Reveal className="mb-8 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-400 uppercase tabular-nums">
              <span className="text-zinc-400" aria-hidden="true">
                03 /
              </span>
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.stack.kicker}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
              {copy.stack.title}
            </h2>
            <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
              {copy.stack.subtitle}
            </p>
          </Reveal>

          <Reveal delay={60}>
            <StackShowcase categories={profile.skills} />
          </Reveal>
        </section>

        {/* Educación, Cursos e Idiomas */}
        <section id="formacion" className="scroll-mt-20 py-12 sm:py-20">
          <Reveal className="mb-10 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-400 uppercase tabular-nums">
              <span className="text-zinc-400" aria-hidden="true">
                04 /
              </span>
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.formation.kicker}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
              {copy.formation.title}
            </h2>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Educación */}
            <Reveal delay={0} className="h-full">
              <SpotlightCard className="h-full rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors duration-200 hover:border-zinc-700/90 hover:bg-zinc-900/60">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-zinc-100">
                  <GraduationCap
                    className="h-4 w-4 text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{copy.formation.educationTitle}</span>
                </div>
                <div className="space-y-4">
                  {profile.education.map((edu, idx) => (
                    <div key={idx}>
                      <h3 className="text-base font-semibold text-zinc-100">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-300">
                        {edu.institution}
                      </p>
                      <p className="mt-1 font-mono text-xs text-zinc-400 tabular-nums">
                        {edu.location}{" "}
                        <span aria-hidden="true">·</span> {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Formación complementaria */}
            <Reveal delay={65} className="h-full">
              <SpotlightCard className="h-full rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors duration-200 hover:border-zinc-700/90 hover:bg-zinc-900/60">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-zinc-100">
                  <Award className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>{copy.formation.coursesTitle}</span>
                </div>
                <ul className="space-y-3.5">
                  {profile.courses.map((course, idx) => (
                    <li
                      key={idx}
                      className="flex items-start justify-between gap-3 border-b border-zinc-800/70 pb-3 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-zinc-200">
                          {course.title}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          {course.institution}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-zinc-400 tabular-nums">
                        {course.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>

            {/* Idiomas */}
            <Reveal delay={130} className="h-full">
              <SpotlightCard className="h-full rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors duration-200 hover:border-zinc-700/90 hover:bg-zinc-900/60">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-zinc-100">
                  <Globe className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>{copy.formation.languagesTitle}</span>
                </div>
                <ul className="space-y-3.5">
                  {profile.languages.map((lang, idx) => (
                    <li
                      key={idx}
                      className="border-b border-zinc-800/70 pb-3 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-zinc-200">
                        {lang.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                        {lang.level}
                      </p>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 bg-zinc-950/90">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-20 sm:px-8 md:pb-24">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-100">
                {copy.footer.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                {copy.footer.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <CopyEmailButton email={profile.email} />
              {profile.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={`tel:${phone.href}`}
                  className="surface-card inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 font-mono text-xs text-zinc-300 tabular-nums transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-zinc-700 hover:text-cyan-300 active:scale-[0.97]"
                >
                  <Phone
                    className="h-3.5 w-3.5 text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{phone.display}</span>
                </a>
              ))}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-zinc-700 hover:text-white active:scale-[0.97]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col gap-2 border-t border-zinc-800/80 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
            <p className="tabular-nums">
              ©{" "}
              <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
              {profile.shortName}. {copy.footer.copyrightSuffix}
            </p>
            <Link
              href={cvHref}
              className="w-fit rounded-sm text-zinc-300 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-cyan-300 active:scale-[0.97]"
            >
              {copy.footer.cvLink}
            </Link>
          </div>
        </div>
      </footer>

      {/* Desktop proximity magnification glass dock */}
      <FloatingDock githubUrl={profile.github} />
    </div>
  );
}
