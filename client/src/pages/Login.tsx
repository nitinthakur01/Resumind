
import { useState } from "react";
import { useAppData } from "../contexts/AppContexts";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { server } from "../main";
import axios from "axios";
import { useGoogleLogin } from "@react-oauth/google";
import { features } from "../utils";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser, setIsAuth } = useAppData();

  const handleGoogleLogin = async (authResult: any) => {
    setLoading(true);
    try {
      const result = await axios.post(`${server}/api/user/login`, {
        code: authResult["code"],
      });

      localStorage.setItem("token", result.data.token);
      toast.success(result.data.message);
      setLoading(false);
      setUser(result.data.user);
      setIsAuth(true);
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Problem while login");
      setLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: handleGoogleLogin,
    onError: handleGoogleLogin,
    flow: "auth-code",
  });

  return (
    <div className="bg-page min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="orb w-96 h-96 bg-indigo-500 -top-20 -left-20" />
      <div className="orb w-80 h-80 bg-emerald-500 bottom-10 right-0" />
      <div className="orb w-64 h-64 bg-violet-600 top-1/2 left-1/2 -translate-x-1/2" />

      <div className="glass-card w-full max-w-md p-7 sm:p-10 flex flex-col items-center gap-7 z-10 border border-white/10 shadow-2xl shadow-black/30">

        <div className="flex flex-col items-center gap-4 text-center">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-indigo-500 flex items-center justify-center shadow-xl shadow-indigo-500/30">
              <span className="text-3xl font-black text-white">R</span>
            </div>
            <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#111] border border-white/10 flex items-center justify-center">
              <Sparkles size={14} className="text-indigo-400" />
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Resumind<span className="text-indigo-400">AI</span>
            </h1>
            <p className="text-white/40 text-sm mt-2 leading-relaxed max-w-xs mx-auto">
              Your AI-powered career companion. Build better resumes, prepare
              for interviews, and move closer to your dream job.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {features.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="feature-pill hover:border-indigo-500/30 transition-all duration-300"
            >
              <Icon size={12} className="text-indigo-400" />
              {label}
            </span>
          ))}
        </div>

        <div className="divider-subtle w-full" />

        <div className="w-full flex flex-col gap-4">
          <div className="text-center">
            <h2 className="text-white font-semibold text-lg">
              Welcome Back!
            </h2>
            <p className="text-white/35 text-xs mt-1">
              Sign in to continue your career journey
            </p>
          </div>

          <button
            className="btn-google w-full flex items-center justify-center gap-3 py-3.5 rounded-xl border border-white/10 hover:border-indigo-500/40 hover:bg-white/5 transition-all duration-300 disabled:opacity-50"
            onClick={googleLogin}
            disabled={loading}
          >
            {loading ? (
              <p className="text-gray-400 animate-pulse">
                Please wait...
              </p>
            ) : (
              <>
                <img src="/google.svg" alt="Google" className="w-5 h-5" />
                <span className="font-semibold text-sm">
                  Continue with Google
                </span>
                <ArrowRight size={16} className="text-white/40" />
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 text-[11px] text-white/30">
            <ShieldCheck size={13} className="text-emerald-400" />
            Secure authentication powered by Google
          </div>
        </div>

        <div className="text-[11px] text-white/25 text-center leading-relaxed">
          By signing in, you agree to our{" "}
          <a
            href="#"
            className="underline underline-offset-2 hover:text-indigo-400 transition-colors"
          >
            Terms
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="underline underline-offset-2 hover:text-indigo-400 transition-colors"
          >
            Privacy Policy
          </a>
          .
        </div>
      </div>
    </div>
  );
};

export default Login;
