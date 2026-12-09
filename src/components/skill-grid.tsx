import Image from "next/image";
import type { Skill } from "@/content/skills";

function initials(name: string) {
  return name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

/** A grid of logo tiles: icon on top, name underneath. */
export function SkillGrid({ items, label }: { items: Skill[]; label: string }) {
  return (
    <ul aria-label={label} className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
      {items.map((skill) => (
        <li
          key={skill.name}
          className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface px-2 py-4 text-center transition-colors hover:border-accent/40"
        >
          {skill.icon ? (
            <Image
              src={`/skills/${skill.icon.includes(".") ? skill.icon : `${skill.icon}.svg`}`}
              alt=""
              width={40}
              height={40}
              // Dark logos: invert to light, then rotate hue back so colours survive.
              className={`size-10 object-contain ${skill.dark ? "invert hue-rotate-180" : ""}`}
            />
          ) : (
            <span
              aria-hidden
              className="flex size-10 items-center justify-center rounded-lg bg-surface-2 font-display text-sm font-bold text-accent"
            >
              {initials(skill.name)}
            </span>
          )}
          <span className="text-xs leading-tight text-text/90">{skill.name}</span>
        </li>
      ))}
    </ul>
  );
}
