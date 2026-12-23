import type { Metadata } from "next";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { PrintToolbar } from "@/components/PrintToolbar";
import { QrCodeBadge } from "@/components/QrCodeBadge";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "CV",
  description: `Currículum Vitae de ${profile.fullName} — ${profile.headline}.`,
};

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export default function CvPage() {
  return (
    <div className="min-h-screen bg-zinc-900 print:min-h-0 print:bg-white">
      <PrintToolbar />

      <main className="px-4 py-8 print:p-0">
        <article className="mx-auto max-w-[8.5in] bg-white px-8 py-7 text-slate-900 shadow-2xl print:max-w-none print:px-0 print:py-0 print:shadow-none">
          {/* Header */}
          <header className="flex items-start justify-between gap-4 border-b-2 border-slate-900 pb-3">
            <div className="min-w-0 flex-1">
              <h1 className="text-[22px] leading-tight font-bold tracking-tight text-slate-900">
                {profile.fullName}
              </h1>
              <p className="mt-0.5 text-[11.5px] font-semibold text-cyan-800">
                {profile.headline}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[9.5px] text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1 text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-cyan-800"
                >
                  <Mail className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>

                <a
                  href={`tel:${profile.phoneHref}`}
                  className="inline-flex items-center gap-1 text-slate-800 hover:text-cyan-800"
                >
                  <Phone className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-cyan-800"
                >
                  <GitHubIcon className="h-3 w-3 text-slate-500" />
                  <span>{profile.githubHandle}</span>
                </a>

                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-cyan-800"
                >
                  <Globe className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  <span>{profile.website.replace("https://", "")}</span>
                </a>
              </div>
            </div>

            <QrCodeBadge url={profile.website} />
          </header>

          {/* Body */}
          <div className="mt-3 space-y-3">
            {/* Resumen profesional */}
            <section className="break-inside-avoid">
              <h2 className="border-b border-slate-300 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-slate-900 uppercase">
                Perfil Profesional
              </h2>
              <p className="mt-1.5 text-[9.6px] leading-[1.4] text-slate-700">
                {profile.summary}
              </p>
            </section>

            {/* Experiencia profesional */}
            <section>
              <h2 className="border-b border-slate-300 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-slate-900 uppercase">
                Experiencia Profesional
              </h2>
              <div className="mt-1.5 space-y-2.5">
                {profile.experience.map((item) => (
                  <div
                    key={`${item.role}-${item.period}`}
                    className="break-inside-avoid"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[10.5px] font-bold text-slate-900">
                        {item.role}
                      </h3>
                      <span className="shrink-0 font-mono text-[9px] font-semibold text-cyan-800">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-[9.5px] font-medium text-slate-600">
                      {item.department} · {item.organization}
                    </p>
                    <ul className="mt-1 space-y-0.5 pl-3.5 text-[9.3px] leading-[1.35] text-slate-700 list-disc">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Competencias técnicas */}
            <section className="break-inside-avoid">
              <h2 className="border-b border-slate-300 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-slate-900 uppercase">
                Competencias Técnicas
              </h2>
              <div className="mt-1.5 grid grid-cols-2 gap-x-5 gap-y-1.5 text-[9.2px] leading-[1.35]">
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
              <h2 className="border-b border-slate-300 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-slate-900 uppercase">
                Proyectos y Casos de Estudio
              </h2>
              <div className="mt-1.5 grid grid-cols-3 gap-2.5">
                {profile.projects.map((project) => (
                  <div
                    key={project.title}
                    className="rounded border border-slate-200 bg-slate-50/70 p-2"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-[9.5px] leading-snug font-bold text-slate-900">
                        {project.title}
                      </h3>
                    </div>
                    <p className="mt-0.5 font-mono text-[8px] font-medium text-cyan-800">
                      {project.category}
                      {project.isPrivate ? " · Privado" : ""}
                    </p>
                    <p className="mt-1 text-[8.8px] leading-[1.32] text-slate-700">
                      {project.description}
                    </p>
                    <p className="mt-1 font-mono text-[8px] text-slate-600">
                      {project.stack.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Educación, Formación e Idiomas */}
            <div className="grid grid-cols-2 gap-6 break-inside-avoid">
              <div className="space-y-2.5">
                <section>
                  <h2 className="border-b border-slate-300 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-slate-900 uppercase">
                    Educación
                  </h2>
                  <div className="mt-1.5 space-y-1">
                    {profile.education.map((edu) => (
                      <div key={edu.degree}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[9.8px] font-bold text-slate-900">
                            {edu.degree}
                          </h3>
                          <span className="shrink-0 font-mono text-[8.8px] text-cyan-800">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-[9.2px] text-slate-700">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="border-b border-slate-300 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-slate-900 uppercase">
                    Idiomas
                  </h2>
                  <ul className="mt-1.5 space-y-0.5 text-[9.2px] leading-[1.35] text-slate-700">
                    {profile.languages.map((lang) => (
                      <li key={lang.name}>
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
                <h2 className="border-b border-slate-300 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-slate-900 uppercase">
                  Formación Complementaria
                </h2>
                <ul className="mt-1.5 space-y-1.5 text-[9.2px] leading-[1.35]">
                  {profile.courses.map((course) => (
                    <li
                      key={course.title}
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
                      <span className="shrink-0 font-mono text-[8.8px] text-slate-600">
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
