"use client";

import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import profilePhoto from "@/assets/profile.jpg";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { PrintToolbar } from "@/components/PrintToolbar";
import { QrCodeBadge } from "@/components/QrCodeBadge";

export function CvView() {
  const { locale, profile, copy } = useLanguage();
  const qrUrl =
    locale === "en" ? `${profile.website}/?lang=en` : `${profile.website}/`;

  return (
    <div className="min-h-screen bg-zinc-950 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(6,182,212,0.08),transparent_70%)] print:min-h-0 print:bg-white print:bg-none">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-zinc-950 focus:shadow-xl print:hidden"
      >
        {copy.nav.skipToContent}
      </a>

      <PrintToolbar />

      <main
        id="contenido"
        tabIndex={-1}
        className="px-2.5 py-4 focus:outline-none sm:px-4 sm:py-8 print:p-0"
      >
        <article className="cv-sheet hero-enter mx-auto max-w-[8.5in] rounded-xl bg-white px-4 py-5 text-slate-900 shadow-2xl ring-1 ring-white/10 sm:rounded-none sm:px-8 sm:py-7 print:max-w-none print:animate-none print:rounded-none print:px-0 print:py-0 print:shadow-none print:ring-0">
          {/* Header */}
          <header className="flex flex-col gap-4 border-b-2 border-slate-900 pb-4 sm:flex-row sm:items-start sm:justify-between sm:pb-3 print:flex-row print:items-start print:justify-between print:pb-3">
            <div className="grid min-w-0 flex-1 grid-cols-[64px_1fr] items-center gap-x-3 gap-y-2.5 sm:grid-cols-[76px_1fr] sm:items-start sm:gap-x-3.5 sm:gap-y-0.5 print:grid-cols-[76px_1fr] print:items-start print:gap-x-3.5 print:gap-y-0.5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 sm:row-span-2 sm:h-[76px] sm:w-[76px] print:row-span-2 print:h-[76px] print:w-[76px]">
                <Image
                  src={profilePhoto}
                  alt={profile.fullName}
                  width={76}
                  height={76}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0">
                <h1 className="text-lg leading-tight font-bold tracking-tight text-slate-900 sm:text-[21px] print:text-[21px]">
                  {profile.fullName}
                </h1>
                <p className="mt-0.5 text-xs font-semibold text-cyan-800 sm:text-[11px] print:text-[11px]">
                  {profile.headline}
                </p>
              </div>

              <div className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-700 sm:col-span-1 sm:col-start-2 sm:mt-1.5 sm:gap-y-1 sm:text-[9.2px] print:col-span-1 print:col-start-2 print:mt-1.5 print:gap-y-1 print:text-[9.2px]">
                <span className="inline-flex items-center gap-1">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-slate-500 sm:h-3 sm:w-3 print:h-3 print:w-3"
                    aria-hidden="true"
                  />
                  <span>{profile.location}</span>
                </span>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1 break-all text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-cyan-800 sm:break-normal print:break-normal"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-slate-500 sm:h-3 sm:w-3 print:h-3 print:w-3"
                    aria-hidden="true"
                  />
                  <span>{profile.email}</span>
                </a>

                <span className="inline-flex flex-wrap items-center gap-1">
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-slate-500 sm:h-3 sm:w-3 print:h-3 print:w-3"
                    aria-hidden="true"
                  />
                  {profile.phones.map((phone, idx) => (
                    <span
                      key={phone.href}
                      className="inline-flex items-center gap-1"
                    >
                      {idx > 0 && (
                        <span className="text-slate-400" aria-hidden="true">
                          /
                        </span>
                      )}
                      <a
                        href={`tel:${phone.href}`}
                        className="text-slate-800 tabular-nums hover:text-cyan-800"
                      >
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </span>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-cyan-800"
                >
                  <GitHubIcon className="h-3.5 w-3.5 shrink-0 text-slate-500 sm:h-3 sm:w-3 print:h-3 print:w-3" />
                  <span>{profile.githubHandle}</span>
                </a>

                <a
                  href={qrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 break-all text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-cyan-800 sm:break-normal print:break-normal"
                >
                  <Globe
                    className="h-3.5 w-3.5 shrink-0 text-slate-500 sm:h-3 sm:w-3 print:h-3 print:w-3"
                    aria-hidden="true"
                  />
                  <span>{profile.website.replace("https://", "")}</span>
                </a>
              </div>
            </div>

            <div className="shrink-0 self-start sm:self-auto print:self-auto">
              <QrCodeBadge
                url={qrUrl}
                label={copy.cv.qrLabel}
                ariaLabel={copy.cv.qrAria}
              />
            </div>
          </header>

          {/* Body */}
          <div className="mt-4 space-y-4 sm:mt-3 sm:space-y-3 print:mt-3 print:space-y-3">
            {/* Resumen profesional */}
            <section className="break-inside-avoid">
              <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-[0.08em] text-slate-900 uppercase sm:text-[10px] print:text-[10px]">
                {copy.cv.profileHeading}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-[9.6px] sm:leading-[1.4] print:text-[9.6px] print:leading-[1.4]">
                {profile.summary}
              </p>
            </section>

            {/* Experiencia profesional */}
            <section>
              <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-[0.08em] text-slate-900 uppercase sm:text-[10px] print:text-[10px]">
                {copy.cv.experienceHeading}
              </h2>
              <div className="mt-2 space-y-3 sm:mt-1.5 sm:space-y-2.5 print:mt-1.5 print:space-y-2.5">
                {profile.experience.map((item, idx) => (
                  <div key={idx} className="break-inside-avoid">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 print:flex-row print:items-baseline print:justify-between print:gap-2">
                      <h3 className="text-sm font-bold text-slate-900 sm:text-[10.5px] print:text-[10.5px]">
                        {item.role}
                      </h3>
                      <span className="shrink-0 font-mono text-xs font-semibold text-cyan-800 tabular-nums sm:text-[9px] print:text-[9px]">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-600 sm:text-[9.5px] print:text-[9.5px]">
                      {item.department} · {item.organization}
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700 sm:mt-1 sm:space-y-0.5 sm:pl-3.5 sm:text-[9.3px] sm:leading-[1.35] print:mt-1 print:space-y-0.5 print:pl-3.5 print:text-[9.3px] print:leading-[1.35]">
                      {item.highlights.map((bullet, bulletIdx) => (
                        <li key={bulletIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Competencias técnicas */}
            <section className="break-inside-avoid">
              <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-[0.08em] text-slate-900 uppercase sm:text-[10px] print:text-[10px]">
                {copy.cv.skillsHeading}
              </h2>
              <div className="mt-1.5 grid grid-cols-1 gap-2 text-xs leading-relaxed sm:grid-cols-2 sm:gap-x-5 sm:gap-y-1.5 sm:text-[9.2px] sm:leading-[1.35] print:grid-cols-2 print:gap-x-5 print:gap-y-1.5 print:text-[9.2px] print:leading-[1.35]">
                {profile.skills.map((category) => (
                  <div key={category.id}>
                    <span className="font-bold text-slate-900">
                      {category.title}:{" "}
                    </span>
                    <span className="text-slate-700">
                      {category.items.join(" · ")}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Proyectos y Casos de Estudio */}
            <section className="break-inside-avoid">
              <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-[0.08em] text-slate-900 uppercase sm:text-[10px] print:text-[10px]">
                {copy.cv.projectsHeading}
              </h2>
              <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 print:grid-cols-3">
                {profile.projects.map((project, idx) => (
                  <div
                    key={idx}
                    className="rounded border border-slate-200 bg-slate-50/70 p-2.5 sm:p-2 print:p-2"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-xs leading-snug font-bold text-slate-900 sm:text-[9.5px] print:text-[9.5px]">
                        {project.title}
                      </h3>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] font-medium text-cyan-800 sm:text-[8px] print:text-[8px]">
                      {project.category}
                      {project.isPrivate
                        ? ` · ${copy.projects.privateShort}`
                        : ""}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-[8.8px] sm:leading-[1.32] print:text-[8.8px] print:leading-[1.32]">
                      {project.description}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-600 sm:mt-1 sm:text-[8px] print:mt-1 print:text-[8px]">
                      {project.stack.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Educación, Formación e Idiomas */}
            <div className="grid grid-cols-1 gap-4 break-inside-avoid sm:grid-cols-2 sm:gap-6 print:grid-cols-2 print:gap-6">
              <div className="space-y-4 sm:space-y-2.5 print:space-y-2.5">
                <section>
                  <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-[0.08em] text-slate-900 uppercase sm:text-[10px] print:text-[10px]">
                    {copy.cv.educationHeading}
                  </h2>
                  <div className="mt-1.5 space-y-1">
                    {profile.education.map((edu, idx) => (
                      <div key={idx}>
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 print:flex-row print:items-baseline print:justify-between print:gap-2">
                          <h3 className="text-sm font-bold text-slate-900 sm:text-[9.8px] print:text-[9.8px]">
                            {edu.degree}
                          </h3>
                          <span className="shrink-0 font-mono text-xs text-cyan-800 tabular-nums sm:text-[8.8px] print:text-[8.8px]">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 sm:text-[9.2px] print:text-[9.2px]">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-[0.08em] text-slate-900 uppercase sm:text-[10px] print:text-[10px]">
                    {copy.cv.languagesHeading}
                  </h2>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 sm:space-y-0.5 sm:text-[9.2px] sm:leading-[1.35] print:space-y-0.5 print:text-[9.2px] print:leading-[1.35]">
                    {profile.languages.map((lang, idx) => (
                      <li key={idx}>
                        <span className="font-bold text-slate-900">
                          {lang.name}:{" "}
                        </span>
                        <span>{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section>
                <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-[0.08em] text-slate-900 uppercase sm:text-[10px] print:text-[10px]">
                  {copy.cv.coursesHeading}
                </h2>
                <ul className="mt-1.5 space-y-2 text-xs leading-relaxed sm:space-y-1.5 sm:text-[9.2px] sm:leading-[1.35] print:space-y-1.5 print:text-[9.2px] print:leading-[1.35]">
                  {profile.courses.map((course, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline justify-between gap-2"
                    >
                      <div>
                        <span className="font-semibold text-slate-900">
                          {course.title}
                        </span>
                        <span className="text-slate-600">
                          {" "}
                          — {course.institution}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-slate-600 tabular-nums sm:text-[8.8px] print:text-[8.8px]">
                        {course.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
