
import {
  Calendar,
  Crown,
  LogOut,
  Mail,
  Zap,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  UserRound,
} from "lucide-react";

import { useAppData } from "../contexts/AppContexts";
import { HashLink } from "react-router-hash-link";

const Account = () => {
  const { user, LogoutUser } = useAppData();

  const isPro =
    user?.subscription && new Date() < new Date(user.subscription);

  const freeUsed = user?.freeRequestsUsed ?? 0;
  const freeLeft = Math.max(0, 7 - freeUsed);
  const usagePercentage = Math.min(100, (freeUsed / 7) * 100);

  const expiryDate = user?.subscription
    ? new Date(user.subscription).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div className="bg-page min-h-screen flex items-start justify-center px-4 pt-28 pb-16 relative overflow-hidden">

      {/* Background Effects */}
      <div className="orb w-72 h-72 bg-indigo-500 -top-20 -right-20 opacity-20" />
      <div className="orb w-64 h-64 bg-emerald-500 bottom-10 -left-20 opacity-15" />

      <div className="w-full max-w-3xl flex flex-col gap-6 relative z-10">

        {/* Page Heading */}
        <div className="mb-2">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-2">
            <UserRound size={14} />
            My Account
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Account <span className="text-indigo-400">Dashboard</span>
          </h1>

          <p className="text-white/40 text-sm mt-2">
            Manage your profile, subscription and account activity.
          </p>
        </div>

        {/* Profile Card */}
        <div className="glass-card p-6 sm:p-7 flex flex-wrap items-center gap-5 border border-white/10">

          <div className="relative">
            <img
              src="/user.png"
              alt="Profile"
              className="w-20 h-20 rounded-2xl object-cover ring-2 ring-indigo-500/30"
            />

            <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-[#111] border border-white/10 flex items-center justify-center">
              <CheckCircle2 size={16} className="text-emerald-400" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs text-white/30 uppercase tracking-widest mb-1">
              Welcome back
            </p>

            <h2 className="font-bold text-xl text-white truncate">
              {user?.name}
            </h2>

            <p className="text-white/40 text-sm flex items-center gap-1.5 mt-1 truncate">
              <Mail size={13} />
              {user?.email}
            </p>

            <div className="mt-3">
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full border ${
                isPro
                  ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
                  : "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
              }`}>
                {isPro ? <Crown size={12} /> : <Zap size={12} />}
                {isPro ? "PRO MEMBER" : "FREE MEMBER"}
              </span>
            </div>
          </div>

          <button
            className="feature-pill gap-2 text-red-400 border-red-500/20 hover:bg-red-500/10 transition-colors cursor-pointer px-4 py-2"
            onClick={LogoutUser}
          >
            <LogOut size={13} />
            Sign out
          </button>
        </div>

        {/* Subscription Card */}
        <div className={`glass-card p-6 sm:p-7 border ${
          isPro ? "border-emerald-500/25" : "border-white/10"
        }`}>

          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-widest">
                Your Subscription
              </p>
              <h2 className="text-xl font-bold text-white mt-1">
                Plan Details
              </h2>
            </div>

            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              isPro ? "bg-emerald-500/15" : "bg-indigo-500/10"
            }`}>
              {isPro ? (
                <Crown size={22} className="text-emerald-400" />
              ) : (
                <Zap size={22} className="text-indigo-400" />
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black text-white">
                {isPro ? "Pro Plan" : "Free Plan"}
              </h3>

              <p className="text-white/40 text-sm mt-1">
                {isPro
                  ? "Enjoy your premium experience."
                  : "You're currently using the free plan."}
              </p>

              {isPro && expiryDate && (
                <p className="text-white/40 text-xs flex items-center gap-2 mt-3">
                  <Calendar size={13} />
                  Expires on {expiryDate}
                </p>
              )}
            </div>

            {!isPro && (
              <HashLink
                to="/#pricing"
                className="btn-primary text-sm font-semibold px-5 py-3 rounded-xl flex items-center gap-2"
              >
                Upgrade to Pro
                <ArrowUpRight size={16} />
              </HashLink>
            )}

            {isPro && (
              <span className="text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <ShieldCheck size={16} />
                Premium Active
              </span>
            )}
          </div>
        </div>

        {/* Usage Analytics */}
        {!isPro && (
          <div className="glass-card p-6 sm:p-7 border border-white/10">

            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-white/30 uppercase tracking-widest">
                  Usage Analytics
                </p>
                <h2 className="text-xl font-bold text-white mt-1">
                  Request Overview
                </h2>
              </div>

              <div className="w-11 h-11 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                <Zap size={20} className="text-indigo-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">

              <div className="bg-white/3 border border-white/5 rounded-xl p-4">
                <p className="text-white/40 text-xs">Requests Used</p>
                <h3 className="text-3xl font-black text-white mt-2">
                  {freeUsed}
                  <span className="text-sm text-white/30 font-medium"> / 7</span>
                </h3>
              </div>

              <div className="bg-white/3 border border-white/5 rounded-xl p-4">
                <p className="text-white/40 text-xs">Requests Remaining</p>
                <h3 className="text-3xl font-black text-emerald-400 mt-2">
                  {freeLeft}
                </h3>
              </div>

            </div>

            <div className="flex justify-between items-center text-sm mb-3">
              <span className="text-white/50">Free plan usage</span>
              <span className="text-indigo-400 font-semibold">
                {Math.round(usagePercentage)}%
              </span>
            </div>

            <div className="w-full h-2 bg-white/8 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-700"
                style={{ width: `${usagePercentage}%` }}
              />
            </div>

            {freeLeft === 0 ? (
              <p className="text-xs text-amber-400 mt-4 flex items-center gap-2">
                <Clock size={14} />
                You've used all your free requests. Upgrade to continue.
              </p>
            ) : (
              <p className="text-xs text-white/35 mt-4">
                You have {freeLeft} free requests available to explore ResumindAI.
              </p>
            )}
          </div>
        )}

        {/* Plan Benefits */}
        <div className="glass-card p-6 sm:p-7 border border-white/10">

          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              <Sparkles size={19} className="text-indigo-400" />
            </div>

            <div>
              <h2 className="font-bold text-white">Your Career Toolkit</h2>
              <p className="text-white/35 text-xs mt-0.5">
                Tools available in ResumindAI
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {[
              "AI Resume Analysis",
              "Professional Resume Builder",
              "Interview Preparation",
              "ATS Score Evaluation",
            ].map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5"
              >
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span className="text-sm text-white/65">{feature}</span>
              </div>
            ))}

          </div>
        </div>

        {/* Upgrade Banner */}
        {!isPro && (
          <div className="glass-card p-6 sm:p-8 border border-indigo-500/20 relative overflow-hidden">

            <div className="orb w-40 h-40 bg-indigo-500 -right-10 -top-10 opacity-20" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-5">

              <div>
                <div className="flex items-center gap-2 text-indigo-400 mb-2">
                  <Crown size={17} />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Unlock More
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white">
                  Ready to take your career further?
                </h2>

                <p className="text-white/40 text-sm mt-2">
                  Upgrade your plan and unlock your full career potential.
                </p>
              </div>

              <HashLink
                to="/#pricing"
                className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap flex items-center gap-2"
              >
                Explore Plans
                <ArrowUpRight size={16} />
              </HashLink>

            </div>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-white/20 text-xs">
          ResumindAI · Your AI-powered career companion
        </p>

      </div>
    </div>
  );
};

export default Account;
