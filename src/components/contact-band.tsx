import { site } from "@/lib/site";
import { SocialLinks } from "./social-links";

/** Closing call to action, shown at the bottom of Home and About. */
export function ContactBand() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="relative overflow-hidden rounded-xl border border-accent/40 bg-surface p-8 sm:p-12">
        <p className="font-mono text-xs tracking-widest text-accent uppercase">Get in touch</p>
        <h2
          id="contact-title"
          className="mt-3 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] font-extrabold tracking-[-0.035em]"
        >
          Have an idea, an opportunity or a question?
        </h2>
        <p className="mt-4 max-w-xl leading-7 text-muted">
          Email is the fastest way to reach me.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-bg transition-colors hover:bg-accent-strong"
          >
            {site.email}
          </a>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
