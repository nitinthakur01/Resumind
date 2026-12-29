
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTABanner = () => {
  return (
    <section className="px-6 py-28 md:px-12">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-indigo-400/20 bg-slate-950 px-7 py-16 shadow-2xl shadow-indigo-950/40 md:px-16 md:py-20">

        {/* Background effects */}
        <div className="pointer-events-none absolute -left-32 -top-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-indigo-500/10 via-transparent to-emerald-500/5" />

        {/* Decorative grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">

          {/* Top badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-widest text-emerald-300 uppercase">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Your career upgrade starts here
          </div>

          {/* Heading */}
          <h2
            className="mb-6 text-4xl leading-tight font-extrabold tracking-tight text-white md:text-6xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Stop applying blindly.
            <br />
            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              Start getting noticed.
            </span>
          </h2>

          {/* Description */}
          <p className="mb-9 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
            Your skills deserve the right opportunity. Optimize your resume,
            match your dream roles, and prepare for interviews with AI-powered
            career tools.
          </p>

          {/* CTA */}
          <Link
            to={"/analyze"}
            className="group inline-flex items-center gap-3 rounded-xl bg-linear-to-r from-indigo-500 to-violet-500 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-1 hover:from-indigo-400 hover:to-violet-400 hover:shadow-2xl hover:shadow-indigo-500/40 md:text-base"
          >
            Analyse My Resume Free
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {/* Supporting text */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400">✓</span>
              Free to get started
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400">✓</span>
              AI-powered insights
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400">✓</span>
              Career-ready tools
            </span>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-1/2 h-0.5 w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-indigo-400/70 to-transparent" />
      </div>
    </section>
  );
};

export default CTABanner;
