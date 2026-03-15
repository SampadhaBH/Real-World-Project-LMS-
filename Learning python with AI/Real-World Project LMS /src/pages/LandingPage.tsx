import { Link } from "react-router-dom";
import { PROJECT_COURSES } from "../data/courses";
import { FiArrowRight, FiGitBranch, FiStar, FiUsers } from "react-icons/fi";

export const LandingPage = () => {
  return (
    <div className="space-y-12">
      <section className="grid gap-10 md:grid-cols-[3fr,2fr] items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-200">
            <FiGitBranch className="h-3 w-3" />
            100% project-first · 0% slides
          </span>

          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-50">
            Learn by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-emerald-300">
              shipping real industry projects
            </span>
            , not watching tutorials.
          </h1>

          <p className="text-sm md:text-base text-slate-300 max-w-xl">
            RealProject LMS is a studio, not a classroom. You&apos;ll build
            production-grade systems like a Netflix recommendation engine, food
            delivery backend, and AI chatbot — all fully GitHub-native with AI
            code review and mentor feedback.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-medium text-slate-50 shadow-lg shadow-brand-600/40 hover:bg-brand-700 transition-colors"
            >
              Start building your first project
              <FiArrowRight className="h-4 w-4" />
            </Link>
            <span className="text-xs text-slate-400">
              No quizzes. Every module ends in a GitHub pull request.
            </span>
          </div>

          <div className="flex flex-wrap gap-6 pt-4 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-slate-800/80 flex items-center justify-center">
                <FiUsers className="h-3.5 w-3.5 text-emerald-300" />
              </div>
              <div>
                <div className="font-semibold text-slate-100">
                  Portfolio-first learning
                </div>
                <div className="text-slate-400">
                  Every course ships a public repo.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-slate-800/80 flex items-center justify-center">
                <FiStar className="h-3.5 w-3.5 text-amber-300" />
              </div>
              <div>
                <div className="font-semibold text-slate-100">
                  Automatic project checks
                </div>
                <div className="text-slate-400">
                  GitHub CI evaluates every checkpoint.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-4 shadow-xl shadow-slate-950/60">
          <div className="flex items-center justify-between pb-3 text-xs text-slate-400">
            <span className="font-medium text-slate-200">
              Live project workspace
            </span>
            <span>GitHub · Auto-eval · Mentor track</span>
          </div>

          <div className="grid gap-3 text-xs">
            {PROJECT_COURSES.map((course) => (
              <Link
                key={course.id}
                to={`/course/${course.slug}`}
                className="group rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3 hover:border-brand-500/80 hover:bg-slate-900 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium text-slate-50">
                    {course.title}
                  </div>
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                    {course.difficulty}
                  </span>
                </div>
                <p className="mt-1 text-slate-400 line-clamp-2">
                  {course.tagline}
                </p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    {course.durationWeeks} weeks · {course.techStack[0]} & more
                  </span>
                  <span className="inline-flex items-center gap-1 text-brand-300 group-hover:text-brand-200">
                    View project
                    <FiArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

