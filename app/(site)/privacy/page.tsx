import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Yoni Mudra handles what you share on this site.",
};

// DRAFT for Jacqueline's review. Confirm the storage vendor's BAA status and
// her Notice of Privacy Practices before launch.
export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 sm:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl text-ink">Privacy</h1>

      <div className="mt-8 space-y-6 text-charcoal leading-relaxed">
        <section>
          <h2 className="font-display text-2xl text-ink">What the booking form collects</h2>
          <p className="mt-2">
            The form asks for your name and how to reach you. It also asks when you are free and what
            brings you in. I use your answers to set up a free consult. I do not sell your information.
            I do not use it for advertising.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Keep clinical details for our call</h2>
          <p className="mt-2">
            Please do not put detailed health information in the form or in email. We can talk about
            what brings you in during the consult.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">If you become a client</h2>
          <p className="mt-2">
            I give you my Notice of Privacy Practices and my disclosure statement before we start.
            They explain how I protect your records and your rights under Washington law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Questions</h2>
          <p className="mt-2">
            Email{" "}
            <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>{" "}
            to ask what I hold about you or to have it deleted.
          </p>
        </section>

        <p className="text-sm">
          In a mental health crisis, call or text <strong>988</strong>.{" "}
          <Link href="/contact" className="underline">Contact</Link>
        </p>
      </div>
    </article>
  );
}
