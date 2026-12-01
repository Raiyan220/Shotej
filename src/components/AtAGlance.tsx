import { ArrowUpRight } from "lucide-react";

/**
 * One-screen summary of the whole case, each point linking to its full section.
 * Written so a reader skimming for problem, market, business, technology and SDG
 * finds each answer in one sentence.
 */
const POINTS = [
  {
    href: "#problem",
    label: "Problem",
    text: "20–44% of Bangladesh’s fruit and vegetables are lost after harvest. With no cold storage, farmers must sell cheap before produce rots.",
  },
  {
    href: "#how",
    label: "Solution",
    text: "A hub agent takes 3 phone photos. Shotej grades the crate, estimates hours left, and picks the best buyer who can take it in time.",
  },
  {
    href: "#who",
    label: "Users",
    text: "Hub agents at Upazila haats use it, produce buyers pay for it, and smallholder farmers get a Bangla SMS. Farmers need no smartphone.",
  },
  {
    href: "#market",
    label: "Market",
    text: "৳5,062 crore of trade a year through 150 major haats. Year-1 pilot: 2 hubs, ৳6.48 crore of trade.",
  },
  {
    href: "#business",
    label: "Business model",
    text: "Free for farmers. Buyers pay a 4% fee plus optional ৳10,000/month alerts. Pilot margin about 51%; no warehouses or trucks owned.",
  },
  {
    href: "#technology",
    label: "Technology",
    text: "A 6 MB CNN runs on the phone and works offline; a weather-based formula turns its grade into hours of shelf life. ৳0 to run the prototype.",
  },
  {
    href: "#impact",
    label: "UN SDG",
    text: "Target 12.3 (halve food loss) first, then 2.3 (small-farmer income) and 8.10 (access to finance), each with a measured number.",
  },
  {
    href: "#roadmap",
    label: "Status",
    text: "Round 1: interactive prototype with simulated data. Dec 11–20: real AI grading, live weather and a database.",
  },
];

export function AtAGlance() {
  return (
    <section aria-labelledby="glance-title" className="border-b border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2
          id="glance-title"
          className="font-display text-2xl font-semibold tracking-tight text-stone-900"
        >
          Shotej at a glance
        </h2>
        <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p) => (
            <li key={p.label} className="bg-white">
              <a href={p.href} className="group flex h-full flex-col p-5 hover:bg-brand-50/60">
                <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {p.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-stone-700">{p.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
