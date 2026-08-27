import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { projects } from "../../data/portfolio";
import { SectionTitle } from "../About/About";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto w-[90%] max-w-[1120px] py-24">
      <div className="flex items-end justify-between">
        <SectionTitle
          number="03"
          eyebrow="SELECTED WORK"
          title="Featured"
          accent="Projects"
        />

        <a
          href="#"
          className="mb-12 hidden items-center gap-2 text-xs font-semibold text-brand-light transition hover:text-brand sm:flex"
        >
          View All <ArrowRight size={16} />
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group overflow-hidden rounded-2xl border border-[#292929] bg-gradient-to-br from-[#171717] to-[#111111] transition duration-300 hover:-translate-y-2 hover:border-[#57534e]"
          >
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#262626] to-[#0c0c0c]">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="grid h-full place-items-center text-2xl font-extrabold text-white/10">
                  {project.title}
                </div>
              )}
            </div>

            <div className="p-5">
              <h3 className="text-lg font-bold text-brand">{project.title}</h3>

              <p className="mt-2 min-h-16 text-xs leading-6 text-brand-light">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#262626] px-2 py-1 text-[10px] font-semibold text-[#a8a29e]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex justify-between border-t border-[#292929] pt-4">
                <a
                  href={project.live}
                  className="flex items-center gap-1.5 text-xs text-brand-light transition hover:text-brand"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>

                <a
                  href={project.github}
                  className="flex items-center gap-1.5 text-xs text-brand-light transition hover:text-brand"
                >
                  <Github size={14} /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
