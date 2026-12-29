
import {
  ArrowRight,
  ChevronRight,
  Zap,
  Sparkles,
  FileCheck2,
  Target,
  TrendingUp,
  CheckCircle2,
  BrainCircuit,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAppData } from "../contexts/AppContexts";

function Hero() {
  const { isAuth } = useAppData();

  return (
    <section className="relative isolate overflow-hidden px-6 pt-32 pb-24 lg:pt-32 lg:pb-32">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-48 left-1/2 h-137.5 w-137.5 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-87.5 w-87.5 rounded-full bg-emerald-500/10 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-size-[28px_28px] opacity-20" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left content */}
        <div className="text-center lg:text-left">

          <div className="mb- inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/6 px-4 py-2 text-xs font-semibold tracking-wider text-emerald-300">
            <Sparkles size={14} />
            AI-POWERED CAREER PLATFORM
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>

          <h1
            className="mb-7 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Build Your Future.
            <br />
            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              Own Your Career.
            </span>
          </h1>

          <p className="mx-auto mb-9 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg lg:mx-0">
            Your career deserves more than guesswork. Analyse your resume,
            improve your ATS score, discover relevant jobs and prepare
            for interviews with the power of AI.
          </p>

          {/* Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">

            <Link
              to={isAuth ? "/jobmatcher" : "/login"}
              className="group flex items-center gap-3 rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-indigo-500/40"
            >
              {isAuth ? "Find Your Best Job" : "Start for Free"}
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#features"
              className="flex items-center gap-2 rounded-xl border border-white/10 px-6 py-4 text-sm font-medium text-white/60 transition-all hover:border-white/25 hover:bg-white/5 hover:text-white"
            >
              Explore Features
              <ChevronRight size={16} />
            </a>

          </div>

          {/* Features */}
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-white/40 lg:justify-start">
            {["AI Resume Analysis", "ATS Optimization", "Smart Job Matching"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  {item}
                </span>
              )
            )}
          </div>

        </div>

        {/* Right dashboard */}
        <div className="relative mx-auto w-full max-w-lg">

          {/* Dashboard */}
          <div className="relative rounded-3xl border border-white/10 bg-[#11131f]/90 p-6 shadow-2xl shadow-indigo-950/40 backdrop-blur-2xl sm:p-8">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] text-white/40">
                  RESUME INTELLIGENCE
                </p>
                <h3 className="text-xl font-bold text-white">
                  AI Analysis
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                <BrainCircuit size={22} />
              </div>
            </div>

            {/* ATS score */}
            <div className="mb-5 flex items-center gap-6 rounded-2xl border border-white/5 bg-white/[0.035] p-5">

              <div className="relative h-24 w-24 shrink-0">
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full -rotate-90"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="264"
                    strokeDashoffset="42"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-white">84</span>
                  <span className="text-[9px] tracking-wider text-white/40">
                    ATS SCORE
                  </span>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <TrendingUp size={14} />
                  Strong Profile
                </div>
                <h4 className="mb-1 font-bold text-white">
                  Great Progress!
                </h4>
                <p className="text-xs leading-relaxed text-white/40">
                  Improve your resume and increase your chances of getting
                  shortlisted.
                </p>
              </div>
            </div>

            {/* Analysis details */}
            <div className="space-y-5">

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <FileCheck2 size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Resume Quality
                    </p>
                    <p className="text-[11px] text-white/35">
                      Content analysis
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-400">
                  Excellent
                </span>
              </div>

              <div className="h-px bg-white/5" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-400">
                    <Target size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Job Compatibility
                    </p>
                    <p className="text-[11px] text-white/35">
                      Skills matching
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-indigo-400">
                  High Match
                </span>
              </div>

            </div>

            {/* Bottom message */}
            <div className="mt-7 flex items-center gap-3 rounded-xl border border-indigo-400/10 bg-linear-to-r from-indigo-500/10 to-emerald-500/10 p-4">
              <Sparkles size={18} className="shrink-0 text-indigo-300" />
              <p className="text-xs leading-relaxed text-white/50">
                Your AI career assistant is ready to help you grow.
              </p>
            </div>

          </div>

          {/* Floating AI badge */}
          <div className="absolute -left-5 top-24 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#191b2a] p-3 shadow-xl sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
              <Zap size={17} />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">AI Powered</p>
              <p className="text-[10px] text-white/40">Smart insights</p>
            </div>
          </div>

          {/* Floating opportunity badge */}
          <div className="absolute -right-4 bottom-20 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#191b2a] p-3 shadow-xl sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-400/10 text-indigo-400">
              <Target size={17} />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Find Your Match</p>
              <p className="text-[10px] text-white/40">Explore opportunities</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
