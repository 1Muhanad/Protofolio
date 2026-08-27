import { Download, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#292929] bg-[#0c0c0c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-[90%] max-w-[1120px] items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="
            grid h-10 w-10 place-items-center
            rounded-xl
            border border-[#57534e]
            text-xl font-extrabold
            text-brand
            shadow-[0_0_25px_rgba(168,162,158,.08)]
            transition
            hover:border-brand-light
            hover:text-brand-light
          "
        >
          M
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="
                text-sm text-brand-muted
                transition
                hover:text-brand
              "
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Download CV */}
        <a
          href="/cv.pdf"
          download
          className="
            hidden items-center gap-2
            rounded-lg
            bg-brand
            px-4 py-2.5
            text-xs font-bold text-black
            shadow-lg shadow-white/10
            transition
            hover:-translate-y-0.5
            hover:bg-brand-light
            md:flex
          "
        >
          <Download size={15} />
          Download CV
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-brand-light transition hover:text-brand md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav
          className="
            mx-auto mb-3 flex w-[90%] max-w-[1120px]
            flex-col rounded-xl
            border border-[#292929]
            bg-[#141414]
            p-2
            md:hidden
          "
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="
                rounded-lg px-4 py-3
                text-sm text-brand-muted
                transition
                hover:bg-white/5
                hover:text-brand
              "
            >
              {label}
            </a>
          ))}

          <a
            href="/cv.pdf"
            download
            className="
              m-2 flex items-center justify-center gap-2
              rounded-lg
              bg-brand
              px-4 py-3
              text-sm font-semibold text-black
              transition
              hover:bg-brand-light
            "
          >
            <Download size={15} />
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
