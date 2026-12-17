import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.clinician.name}.`,
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 sm:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl text-ink">
        Hi, I&apos;m {site.clinician.name}.
      </h1>

      <div className="mt-8 space-y-5 text-charcoal leading-relaxed">
        <p>
          I hold a master&apos;s in clinical mental health counseling from Antioch University Seattle, with training in art therapy and drama therapy. I also coach.
        </p>
        <p>
          I served in the Marine Corps and spent eleven years as a recruiter. I know what high-functioning camouflage looks like from the inside.
        </p>
        <p>
          I work with people whose inner lives have more to say than words can hold. We use paint, clay or story. You pick what fits.
        </p>

        <ul className="pt-2 space-y-1 text-sm text-charcoal">
          <li>· Seattle in-person; telehealth across Washington.</li>
          <li>· I applied for my Washington associate license in December 2026. Counseling opens once it is issued. I will practice under an approved supervisor.</li>
          <li>· Coaching is separate from counseling and does not treat mental health conditions.</li>
          <li>· Private pay. I give superbills on request.</li>
        </ul>
      </div>

      <div className="mt-10">
        <Link
          href="/book"
          className="inline-flex items-center rounded-full bg-sage text-cream px-6 py-3 font-medium hover:bg-sage-ink transition-colors"
        >
          Book a free 15-min consult
        </Link>
        {site.psychologyTodayUrl && (
          <a
            href={site.psychologyTodayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center rounded-full border border-sage/60 text-sage-ink px-6 py-3 hover:bg-sage/10"
          >
            View my Psychology Today profile
          </a>
        )}
      </div>
    </article>
  );
}
