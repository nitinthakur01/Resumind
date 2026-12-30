
import { useState } from "react";
import { useAppData } from "../contexts/AppContexts";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAuth, user } = useAppData();

  return (
    <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-white/[0.07] bg-[#080b14]/85 backdrop-blur-2xl shadow-lg shadow-black/10">

      <Link
        to={"/"}
        onClick={() => setOpen(false)}
        className="flex items-center gap-2.5"
      >
        <div className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex justify-center items-center shadow-lg shadow-indigo-500/25">
          <span className="text-white text-lg font-bold">R</span>
        </div>

        <span
          className="font-extrabold text-xl tracking-tight text-white"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Resumind<span className="bg-linear-to-br from-indigo-400 to-emerald-400 bg-clip-text text-transparent">AI</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm text-white/45">
        <Link to={"/analyze"} className="hover:text-indigo-300 transition-colors duration-300">
          ResumeAnalyzer
        </Link>
        <Link to={"/jobmatcher"} className="hover:text-indigo-300 transition-colors duration-300">
          JobMatcher
        </Link>
        <Link to={"/resumebuilder"} className="hover:text-indigo-300 transition-colors duration-300">
          ResumeBuilder
        </Link>
        <Link to={"/interviewprep"} className="hover:text-indigo-300 transition-colors duration-300">
          InterviewPrep
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-3">
        {isAuth ? (
          <Link
            to={"/account"}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-2 hover:border-indigo-400/30 hover:bg-white/[0.07] transition-all"
          >
            <img
              src="/user.png"
              alt=""
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-400/20"
            />
            <span className="text-sm text-white/75">
              {user?.name?.split(" ")[0]}
            </span>
          </Link>
        ) : (
          <>
            <Link
              to={"/login"}
              className="text-sm text-white/50 hover:text-white transition-colors px-4 py-2"
            >
              Sign in
            </Link>
            <Link
              to={"/login"}
              className="bg-linear-to-br from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all duration-300"
            >
              Get Started Free
            </Link>
          </>
        )}
      </div>

      <button
        className="md:hidden text-white/60 hover:text-white p-2 rounded-lg border border-white/10 bg-white/4 transition-colors"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="absolute top-full inset-x-0 bg-[#080b14]/95 backdrop-blur-2xl border-b border-white/[0.07] flex flex-col gap-4 px-6 py-6 md:hidden shadow-2xl shadow-black/30">

          <Link
            to={"/analyze"}
            onClick={() => setOpen(false)}
            className="text-white/55 hover:text-indigo-300 transition-colors py-2"
          >
            ResumeAnalyzer
          </Link>

          <Link
            to={"/jobmatcher"}
            onClick={() => setOpen(false)}
            className="text-white/55 hover:text-indigo-300 transition-colors py-2"
          >
            JobMatcher
          </Link>

          <Link
            to={"/resumebuilder"}
            onClick={() => setOpen(false)}
            className="text-white/55 hover:text-indigo-300 transition-colors py-2"
          >
            ResumeBuilder
          </Link>

          <Link
            to={"/interviewprep"}
            onClick={() => setOpen(false)}
            className="text-white/55 hover:text-indigo-300 transition-colors py-2"
          >
            InterviewPrep
          </Link>

          {isAuth ? (
            <Link
              to={"/account"}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 border-t border-white/10 pt-5 hover:opacity-80 transition-opacity"
            >
              <img
                src="/user.png"
                alt=""
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-400/20"
              />
              <span className="text-sm text-white/70">
                {user?.name?.split(" ")[0]}
              </span>
            </Link>
          ) : (
            <>
              <Link
                to={"/login"}
                onClick={() => setOpen(false)}
                className="text-sm text-white/50 hover:text-white transition-colors py-2"
              >
                Sign in
              </Link>

              <Link
                to={"/login"}
                onClick={() => setOpen(false)}
                className="bg-linear-to-br from-indigo-500 to-violet-600 text-white text-sm font-semibold text-center px-5 py-3 rounded-xl shadow-lg shadow-indigo-500/20"
              >
                Get Started Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
