import { ExternalLink, Github } from "lucide-react";
import { projects } from "../../data/portfolio";
import { SectionTitle } from "../About/About";
import { useEffect, useRef, useState } from "react";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative mx-auto w-[90%] max-w-[1120px] py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-[120px]" />

      <SectionTitle
        number="03"
        eyebrow="SELECTED WORK"
        title="Featured"
        accent="Projects"
      />

      <div className="space-y-20">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const projectRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      }
    );

    if (projectRef.current) {
      observer.observe(projectRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // المشروع الفردي من الشمال
  // المشروع الزوجي من اليمين
  const fromLeft = index % 2 === 0;

  const animation = isVisible
    ? "translate-x-0 opacity-100"
    : fromLeft
      ? "-translate-x-24 opacity-0"
      : "translate-x-24 opacity-0";

  // عكس الصورة والكلام كل Project
  const reverse = index % 2 !== 0;

  return (
    <article
      ref={projectRef}
      className={`group grid items-center gap-8 transition-all duration-1000 ease-out lg:grid-cols-2 lg:gap-14 ${animation} ${
        reverse
          ? "lg:[&>div:first-child]:order-2"
          : ""
      }`}
    >
      {/* Project Image */}
      <div className="relative h-[260px] overflow-hidden rounded-2xl border border-[#292929] bg-gradient-to-br from-[#262626] to-[#0c0c0c] shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:h-[340px] lg:h-[380px]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-2xl font-extrabold text-white/10">
            {project.title}
          </div>
        )}

        <div className="absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-transparent" />
      </div>

      {/* Project Info */}
      <div className="flex flex-col">
        <span className="text-[11px] font-bold tracking-[2px] text-brand-muted">
          PROJECT {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-brand sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-5 max-w-lg text-sm leading-8 text-brand-light">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#292929] bg-[#171717] px-3 py-1.5 text-[10px] font-semibold text-brand-light transition duration-300 hover:border-[#57534e]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-7 flex gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-[#292929] bg-[#171717] px-4 py-2.5 text-xs font-semibold text-brand-light shadow-[0_5px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#57534e] hover:bg-[#3f5481] hover:text-brand hover:shadow-[0_8px_25px_rgba(0,0,0,0.35)]"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-[#292929] bg-[#171717] px-4 py-2.5 text-xs font-semibold text-brand-light shadow-[0_5px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#57534e] hover:bg-[#222] hover:text-brand hover:shadow-[0_8px_25px_rgba(0,0,0,0.35)]"
          >
            <Github size={15} />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}