
import { CheckCircle2, Star } from "lucide-react";
import { Features as features } from "../utils";

function Features() {
  return (
    <section
      id="features"
      className="relative mx-auto max-w-7xl overflow-hidden px-6 py-28 md:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-64 w-112.5 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl" />

      {/* Section heading */}
      <div className="relative mb-16 text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-xs font-semibold text-indigo-300">
          <Star size={13} className="text-indigo-400" />
          Everything you need
        </span>

        <h2
          className="text-3xl font-extrabold tracking-tight text-white md:text-5xl"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Four tools. One{" "}
          <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
            career leap.
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/45 md:text-base">
          From your resume to the offer letter, we've got every step covered.
        </p>
      </div>

      {/* Feature cards */}
      <div className="relative grid gap-6 md:grid-cols-2">
        {features.map(({ icon: Icon, color, glow, title, desc, bullets }) => (
          <div
            key={title}
            className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-slate-900 hover:shadow-xl hover:shadow-indigo-950/30 md:p-8"
          >
            {/* Card glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl transition-all duration-500 group-hover:bg-indigo-500/20" />

            {/* Icon */}
            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-r ${color} shadow-xl ${glow}`}
            >
              <Icon size={20} className="text-white" />
            </div>

            {/* Content */}
            <div className="relative">
              <h3
                className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-indigo-300"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {title}
              </h3>

              <p className="text-sm leading-relaxed text-white/45">
                {desc}
              </p>
            </div>

            {/* Features list */}
            <ul className="relative flex flex-col gap-3">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-3 text-sm text-white/60"
                >
                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-emerald-400"
                  />
                  {b}
                </li>
              ))}
            </ul>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-indigo-500 to-emerald-400 transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
