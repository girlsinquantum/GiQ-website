import { ArrowUpRight, CalendarDays, Gift, Globe2, Clock } from "lucide-react";

const GIQ_APPLICATION_URL = "https://uwaterloo.ca/institute-for-quantum-computing/form/qsys-2027-application-girls-in-q";
const HIGH_SCHOOLER_COMMUNITY_URL = "https://chat.whatsapp.com/F8TqqVMdNwx50UhjNPLZ71";
const IQC_QSYS_URL ="https://uwaterloo.ca/institute-for-quantum-computing/outreach/qsys";

const DETAILS = [
  { icon: CalendarDays, label: "Dates", value: "August 3 – 12, 2027 (online)" },
  { icon: Globe2, label: "Optional lab day", value: "August 16, 2027, in person in the Waterloo region" },
  { icon: Gift, label: "Cost", value: "100% free, no application or registration fees" },
  { icon: Clock, label: "Deadline", value: "May 2, 2027" },
];

export default function QsysAnnouncement() {
  return (
    <section className="px-4 py-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-giq-deep via-purple-700 to-giq-dark p-8 text-white shadow-2xl md:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-giq-purple/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-giq-main/30 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <span className="inline-block rounded-full bg-giq-yellow px-4 py-1 text-xs font-black uppercase tracking-widest text-giq-text">
              Exclusive opportunity
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">Apply for QSYS 2027</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/90">
              Girls in Quantum has partnered with the Institute for Quantum Computing (IQC) at the University of
              Waterloo to offer a dedicated pathway for our community. For the first time in the program&apos;s
              history, QSYS is open to international students!
            </p>
            <p className="mt-4 leading-relaxed text-white/80">
              QSYS (Quantum School for Young Students) is a 9-day virtual enrichment program with live lectures and
              interactive problem-solving on quantum information science.
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {DETAILS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                  <Icon size={20} className="mt-0.5 shrink-0 text-giq-yellow" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-white/70">{label}</dt>
                    <dd className="mt-1 text-sm font-semibold">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-center rounded-3xl bg-white p-7 text-giq-text shadow-xl lg:col-span-2">
            <h3 className="text-xl font-bold">How to apply</h3>
            <ol className="mt-5 space-y-5">
              <li className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-giq-main font-bold text-white">1</span>
                <p className="text-sm leading-relaxed text-gray-700">
                  <a
                    href={HIGH_SCHOOLER_COMMUNITY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-giq-dark underline decoration-giq-main underline-offset-2 hover:text-giq-deep"
                  >
                    Join the GiQ High Schooler Community.
                  </a>{" "}
                  You must be an
                  active GiQ member to be eligible for this reserved pathway. If you haven&apos;t joined yet, please
                  do so first!
                </p>
              </li>
              <li className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-giq-main font-bold text-white">2</span>
                <p className="text-sm leading-relaxed text-gray-700">
                  <strong className="text-giq-text">Apply via the exclusive GiQ form.</strong> International
                  students (GiQ members) must use the private application form below.
                </p>
              </li>
            </ol>

            <a
              href={GIQ_APPLICATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-giq-deep px-6 py-3.5 font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-purple-800"
            >
              Apply with the GiQ form <ArrowUpRight size={18} />
            </a>
            <p className="mt-4 text-center text-xs text-gray-500">
              Canadian residents should apply directly through the{" "}
              <a href={IQC_QSYS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-giq-dark underline">
                IQC website
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
