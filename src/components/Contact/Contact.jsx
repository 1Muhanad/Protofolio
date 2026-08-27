import { ArrowRight, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-[90%] max-w-[1120px] py-24">
      <div className="relative overflow-hidden rounded-3xl border border-[#292929] bg-[#141414] p-8 sm:p-12">
        {/* Subtle Glow */}
        <div className="absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#a8a29e]/5 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="text-[11px] font-bold tracking-[2px] text-brand-muted">
              LET&apos;S CONNECT
            </span>

            <h2 className="mt-3 text-4xl font-extrabold text-brand sm:text-5xl">
              Let&apos;s work{" "}
              <span className="text-brand-light">together.</span>
            </h2>

            <p className="mt-4 text-sm text-brand-light">
              Have a project or opportunity? Feel free to reach out.
            </p>

            <a
              href="mailto:muhanadelaidy@email.com"
              className="mt-5 inline-flex items-center gap-2 text-sm text-brand-light transition hover:text-brand"
            >
              <Mail size={17} />
              muhanadelaidy@email.com
            </a>
          </div>

          <a
            href="mailto:muhanadelaidy@email.com"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-black shadow-xl shadow-white/10 transition hover:-translate-y-1 hover:bg-brand-light"
          >
            Send Me a Message
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
