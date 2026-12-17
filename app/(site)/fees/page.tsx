import Link from "next/link";
import type { Metadata } from "next";
import { fees } from "@/lib/site";

export const metadata: Metadata = { title: "Fees" };

export default function FeesPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl text-ink">Fees</h1>

      <dl className="mt-8 divide-y divide-line border-y border-line">
        <Row label="15-min consult">Free.</Row>
        <Row label="Counseling (60 min)">Opens once my Washington associate license is issued.</Row>
        <Row label="Coaching (60 min)">{fees.coachingRange}</Row>
        <Row label="Insurance">{fees.insuranceStance}</Row>
      </dl>

      <p className="mt-8 text-sm text-charcoal leading-relaxed">
        I hold some sliding scale spots. If the fee is a barrier, tell me at your consult.
      </p>

      <section id="good-faith-estimate" className="mt-12 rounded-2xl border border-line bg-white p-6 scroll-mt-24">
        <h2 className="font-display text-2xl text-ink">Your right to a Good Faith Estimate</h2>
        <div className="mt-4 space-y-3 text-sm text-charcoal leading-relaxed">
          <p>
            Federal law gives you the right to a Good Faith Estimate of what your care will cost.
            This applies if you do not have insurance or you choose not to use it.
          </p>
          <p>
            The estimate covers the total expected cost of the services you schedule with me.
            You can ask for one at any time, including before you schedule.
          </p>
          <p>
            When you schedule at least 3 business days ahead, I give you the estimate in writing
            within 1 business day. When you schedule at least 10 business days ahead, I give it to
            you within 3 business days.
          </p>
          <p>
            If your bill comes in at least $400 more than your estimate, you can dispute the bill.
            Keep a copy of your estimate.
          </p>
          <p>
            To learn more, visit{" "}
            <a className="underline" href="https://www.cms.gov/nosurprises/consumers">www.cms.gov/nosurprises/consumers</a>{" "}
            or call 1-800-985-3059.
          </p>
        </div>
      </section>

      <div className="mt-10">
        <Link href="/book"
          className="inline-flex items-center rounded-full bg-sage text-cream px-6 py-3 font-medium hover:bg-sage-ink transition-colors">
          Book a consult
        </Link>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
      <dt className="font-medium text-ink">{label}</dt>
      <dd className="mt-1 sm:mt-0 sm:col-span-2 text-charcoal">{children}</dd>
    </div>
  );
}
