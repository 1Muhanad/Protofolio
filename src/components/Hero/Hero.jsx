import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import Me from '../../../public/Images/avatar.png'
export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-[calc(100vh-72px)] w-[90%] max-w-[1120px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]"
    >
      {/* LEFT */}
      <div className="relative top-5 z-10 animate-[slideInRight_1s_ease-out_forwards]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#171717] px-4 py-2 text-[11px] font-bold tracking-[2px] text-brand-light">
          <span className="h-2 w-2 rounded-full bg-brand-light shadow-[0_0_12px_#a8a29e]" />
          FRONT-END DEVELOPER
        </span>

        <h1 className="mt-6 text-5xl font-extrabold leading-[.98] tracking-[-3px] text-brand sm:text-6xl lg:text-7xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-[#fafafa] via-[#d4d4d4] to-[#78716c] bg-clip-text text-transparent">
            Muhanad
          </span>
        </h1>

        <h2 className="mt-6 max-w-2xl text-2xl font-bold leading-tight text-[#d4d4d4] sm:text-3xl">
          I build responsive and modern web applications.
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-8 text-brand-light">
          Front-End Developer focused on building clean, user-friendly and
          responsive websites using React and modern technologies.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-black shadow-xl shadow-white/10 transition hover:-translate-y-1 hover:bg-brand-light"
          >
            View My Projects
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg border border-[#404040] px-5 py-3 text-sm font-semibold text-brand-light transition hover:border-[#73716c] hover:bg-[#171717] hover:text-brand"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-6 flex gap-3">
          <Social href="#" icon={<Github size={18} />} />
          <Social href="#" icon={<Linkedin size={18} />} />
          <Social
            href="mailto:muhanadelaidy@email.com"
            icon={<Mail size={18} />}
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative mx-auto flex h-[520px] w-full max-w-[470px] items-center justify-center animate-[slideInLeft_1s_ease-out_forwards]">
        {/* Glow */}
        <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a8a29e]/5 blur-3xl" />

        {/* Circle */}
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#404040] shadow-[0_0_70px_rgba(168,162,158,.12)]" />

        {/* IMAGE CONTAINER */}
        <div
          className="
            absolute left-1/2 top-1/2
            h-[23rem] w-[330px]
            -translate-x-1/2 -translate-y-1/2
            overflow-hidden rounded-[28px]
            border border-[#292929]
            bg-gradient-to-b from-[#1c1c1c] to-[#080808]
            transition-transform duration-300 ease-in-out
            hover:scale-105
          "
        >
          <img
            src={Me}
            alt="Muhanad"
            className="
              absolute
              left-1/2
              w-[115%]
              max-w-none
              -translate-x-1/2
              object-contain
              object-bottom
              transition-transform
              duration-300
            "
          />
        </div>
      </div>
    </section>
  );
}

function Social({ href, icon }) {
  return (
    <a
      href={href}
      className="
        grid h-10 w-10 place-items-center
        rounded-lg
        border border-[#292929]
        bg-[#141414]
        text-brand-light
        transition
        hover:border-[#57534e]
        hover:bg-[#1c1c1c]
        hover:text-brand
      "
    >
      {icon}
    </a>
  );
}
