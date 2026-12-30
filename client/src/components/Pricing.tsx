import { useNavigate } from "react-router-dom";
import { useAppData } from "../contexts/AppContexts";
import { plans } from "../utils";
import { useState } from "react";
import {
  Check,
  ShieldCheck,
  Sparkles,
  Zap,
  Crown,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { server } from "../main";
import axios from "axios";
import toast from "react-hot-toast";

declare global {
  interface Window {
    Razorpay: any;
  }
}

function StatusBadge() {
  const { isAuth, user } = useAppData();

  if (!isAuth) return null;

  const isPro = user?.subscription && new Date() < new Date(user.subscription);

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-medium ${
        isPro
          ? "bg-emerald-400/10 border-emerald-400/20 text-emerald-300"
          : "bg-white/4 border-white/10 text-white/50"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isPro ? "bg-emerald-400" : "bg-white/30"
        }`}
      />
      {isPro
        ? `Pro Member · Expires ${new Date(
            user!.subscription!,
          ).toLocaleDateString("en-IN")}`
        : "Free Plan · 3 AI requests available"}
    </div>
  );
}

function PlanCTA({
  plan,
  highlight,
}: {
  plan: (typeof plans)[0];
  highlight: boolean;
}) {
  const { isAuth, user, setUser } = useAppData();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const isPro =
    isAuth && user?.subscription && new Date() < new Date(user.subscription);

  if (isAuth && plan.name === "Free") {
    return (
      <div className="mt-auto pt-4 text-center text-xs text-white/40">
        {isPro ? "Your previous plan" : "✓ Your current plan"}
      </div>
    );
  }

  if (isAuth && isPro) {
    return (
      <div className="mt-auto pt-4 text-center text-xs text-emerald-400/70">
        ✓ Already subscribed
      </div>
    );
  }

  const handleSubscribe = async (price: string) => {
    if (!isAuth) {
      navigate("/login");
      return;
    }

    const token = localStorage.getItem("token");
    setLoading(true);

    try {
      const duration = price === "₹299" ? 1 : 6;

      const {
        data: { order },
      } = await axios.post(
        `${server}/api/payment/checkout`,
        { duration },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const options = {
        key: "rzp_test_UIAWJfQmjRguZr",
        amount: order.amount,
        currency: "INR",
        name: "Resumind AI",
        description: "Unlock your career potential",
        order_id: order.id,

        handler: async function (response: any) {
          try {
            const { data } = await axios.post(
              `${server}/api/payment/verify`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            toast.success(data.message);
            setUser(data.updatedUser);
            navigate("/account");
          } catch (error: any) {
            toast.error(
              error.response?.data?.message || "Payment verification failed",
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => setLoading(false),
        },

        theme: {
          color: "#818CF8",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Unable to initiate payment",
      );
      setLoading(false);
    }
  };

  return (
    <button
      onClick={() => handleSubscribe(plan.price)}
      disabled={loading}
      className={`group w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-semibold text-sm transition-all duration-300 disabled:opacity-50 ${
        highlight
          ? "bg-linear-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
          : "bg-white/6 border border-white/10 text-white hover:bg-white/10 hover:border-white/20"
      }`}
    >
      {loading ? (
        "Processing..."
      ) : (
        <>
          {plan.cta}
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </>
      )}
    </button>
  );
}

const Pricing = () => {
  const icons = [Zap, Sparkles, Crown];

  return (
    <section
      id="pricing"
      className="relative overflow-hidden py-24 px-5 sm:px-8 lg:px-12"
    >
      {/* Background effects */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-125 h-87.5 bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-75 h-75 bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wide mb-6">
            <Sparkles size={14} />
            SIMPLE & TRANSPARENT PRICING
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Invest in your career.
            <span className="block mt-2 bg-linear-to-r from-indigo-400 via-violet-400 to-purple-300 bg-clip-text text-transparent">
              Unlock your potential.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-white/45 mt-5 leading-relaxed max-w-lg mx-auto">
            Start for free and get access to powerful AI-powered resume
            insights. Upgrade when you're ready to take your career to the next
            level.
          </p>

          <div className="flex justify-center mt-7">
            <StatusBadge />
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, index) => {
            const Icon = icons[index] || Sparkles;

            return (
              <div
                key={plan.name}
                className={`group relative flex flex-col rounded-3xl p-7 sm:p-8 border transition-all duration-300 ${
                  plan.highlight
                    ? "bg-linear-to-bfrom-indigo-500/12 to-white/3 border-indigo-400/40 shadow-2xl shadow-indigo-500/10 md:scale-[1.04] z-10"
                    : "bg-white/2.5 border-white/8 hover:border-white/20 hover:bg-white/4"
                }`}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-linear-to-r from-indigo-500 to-violet-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-indigo-500/20 whitespace-nowrap">
                      <Sparkles size={11} />
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan icon */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                    plan.highlight
                      ? "bg-indigo-500/20 text-indigo-300"
                      : "bg-white/6 text-white/60"
                  }`}
                >
                  <Icon size={22} />
                </div>

                {/* Plan details */}
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-white/40 mb-3">
                    {plan.name} PLAN
                  </p>

                  <div className="flex items-baseline gap-2">
                    <h3
                      className="text-4xl sm:text-5xl font-black text-white tracking-tight"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      {plan.price}
                    </h3>

                    {plan.period && (
                      <span className="text-sm text-white/40">
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-white/45 mt-3 leading-relaxed min-h-10">
                    {plan.desc}
                  </p>
                </div>

                <div className="h-px bg-white/8 mb-6" />

                {/* Features */}
                <div className="flex flex-col gap-4 mb-9">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/35">
                    What's included
                  </p>

                  {plan.features.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/65"
                    >
                      <div
                        className={`mt-0.5 shrink-0 ${
                          plan.highlight
                            ? "text-indigo-400"
                            : "text-emerald-400"
                        }`}
                      >
                        <CheckCircle2 size={16} />
                      </div>
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-auto">
                  <PlanCTA plan={plan} highlight={plan.highlight} />

                  <p className="flex items-center justify-center gap-1.5 mt-4 text-[10px] text-white/30">
                    <ShieldCheck size={12} />
                    Secure payment powered by Razorpay
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom trust section */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-xs text-white/35">
          <span className="flex items-center gap-2">
            <Check size={14} className="text-emerald-400" />
            No hidden charges
          </span>
          <span className="flex items-center gap-2">
            <Check size={14} className="text-emerald-400" />
            Secure checkout
          </span>
          <span className="flex items-center gap-2">
            <Check size={14} className="text-emerald-400" />
            Upgrade anytime
          </span>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
