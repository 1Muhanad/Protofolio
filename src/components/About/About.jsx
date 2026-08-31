import { BriefcaseBusiness, FolderGit2, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function About() {
  const aboutRef = useRef(null) ; 
  const [isVisible , setIsVisible] = useState(false)

   useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={aboutRef} 
    className={`mx-auto w-[90%] max-w-[1120px] py-24 transition-all duration-700 ease-out ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-20 opacity-0"
      }`}
    >
      <SectionTitle
        number="01"
        eyebrow="GET TO KNOW ME"
        title="About"
        accent="Me"
      />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h3 className="text-2xl font-bold text-brand sm:text-3xl">
            I turn ideas into clean web experiences.
          </h3>

          <p className="mt-5 text-sm leading-8 text-brand-light">
            I&apos;m a Front-End Developer passionate about creating modern,
            responsive and accessible web applications. I enjoy solving UI
            problems and turning designs into real products.
          </p>

          <p className="mt-4 text-sm leading-8 text-brand-light">
            I&apos;m continuously improving my JavaScript and React skills while
            learning more about APIs, performance and modern front-end
            architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Info
            icon={<BriefcaseBusiness />}
            label="Experience"
            value="Junior / Student"
          />

          <Info icon={<FolderGit2 />} label="Projects" value="3+ Completed" />

          <Info icon={<MapPin />} label="Location" value="Egypt" />

          <Info
            icon={
              <span className="h-2.5 w-2.5 rounded-full bg-brand-light shadow-[0_0_12px_#a8a29e]" />
            }
            label="Availability"
            value="Open to work"
          />
        </div>
      </div>
    </section>
  );
}

function Info({ icon, label, value }) {
  return (
    <div
      className="flex min-h-[125px] flex-col justify-center gap-2 rounded-2xl border border-[#292929] bg-gradient-to-br from-[#171717] to-[#111111] p-5 transition duration-300 hover:border-[#57534e] 
    hover:scale-105 sm:items-center"
    >
      <div className="text-brand-light">{icon}</div>

      <span className="text-[11px] text-brand-muted">{label}</span>

      <strong className="text-sm text-brand">{value}</strong>
    </div>
  );
}

export function SectionTitle({ number, eyebrow, title, accent }) {
  return (
    <div className="mb-12 flex items-start gap-4">
      <span className="pt-1 text-xs font-bold text-brand-muted">{number}</span>

      <div>
        <span className="text-[11px] font-bold tracking-[2px] text-brand-light">
          {eyebrow}
        </span>

        <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-brand">
          {title} <span className="text-brand-light">{accent}</span>
        </h2>
      </div>
    </div>
  );
}
