import { Code2 } from "lucide-react";
import { skills } from "../../data/portfolio";
import { SectionTitle } from "../About/About";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto w-[90%] max-w-[1120px] py-24">
      <SectionTitle
        number="02"
        eyebrow="MY TOOLKIT"
        title="My"
        accent="Skills"
      />

      <div className="grid gap-4 md:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div
            key={group}
            className="rounded-2xl border border-[#292929] bg-gradient-to-br from-[#171717] to-[#111111] p-6 transition duration-300 hover:border-[#57534e]"
          >
            <div className="mb-5 flex items-center gap-3">
              <Code2 size={20} className="text-brand-light" />

              <h3 className="font-bold text-brand">{group}</h3>
            </div>

            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-brand-light"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-muted shadow-[0_0_8px_#78716c]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
