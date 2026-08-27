import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mx-auto grid w-[90%] max-w-[1120px] gap-8 border-t border-[#292929] py-10 text-xs text-brand-muted md:grid-cols-3">
      <div>
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-[#404040] font-bold text-brand">
            M
          </span>

          <span className="text-sm font-semibold text-brand-light">
            Muhanad
          </span>
        </div>

        <p className="mt-3 max-w-xs leading-6 text-brand-muted">
          Turning ideas into real web experiences.
        </p>
      </div>

      <div className="flex items-center justify-center gap-6">
        <a href="#home" className="transition hover:text-brand">
          Home
        </a>

        <a href="#about" className="transition hover:text-brand">
          About
        </a>

        <a href="#projects" className="transition hover:text-brand">
          Projects
        </a>

        <a href="#contact" className="transition hover:text-brand">
          Contact
        </a>
      </div>

      <div className="flex items-center justify-end gap-3">
        <a
          href="#"
          className="rounded-lg border border-[#292929] bg-[#141414] p-2 text-brand-muted transition hover:border-[#57534e] hover:bg-[#1c1c1c] hover:text-brand"
        >
          <Github size={15} />
        </a>

        <a
          href="#"
          className="rounded-lg border border-[#292929] bg-[#141414] p-2 text-brand-muted transition hover:border-[#57534e] hover:bg-[#1c1c1c] hover:text-brand"
        >
          <Linkedin size={15} />
        </a>

        <a
          href="mailto:muhanadelaidy@email.com"
          className="rounded-lg border border-[#292929] bg-[#141414] p-2 text-brand-muted transition hover:border-[#57534e] hover:bg-[#1c1c1c] hover:text-brand"
        >
          <Mail size={15} />
        </a>
      </div>

      <p className="text-center text-brand-muted md:col-span-3">
        © 2026 Muhanad. All rights reserved.
      </p>
    </footer>
  );
}
