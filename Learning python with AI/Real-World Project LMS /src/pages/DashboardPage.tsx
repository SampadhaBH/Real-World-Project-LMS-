import { Link } from "react-router-dom";
import { PROJECT_COURSES } from "../data/courses";
import { FiCheckCircle, FiClock, FiGitPullRequest } from "react-icons/fi";

export const DashboardPage = () => {
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">
            Your project studio
          </h2>
          <p className="text-xs text-slate-400 max-w-md">
            Pick one flagship project and go deep. Each project is structured
            as a series of GitHub-driven checkpoints with AI feedback on every
            pull request.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300 border border-emerald-500/40">
            <FiCheckCircle className="h-3.5 w-3.5" />
            Automatic project evaluation enabled
          </div>
          <div className="flex items-center gap-1 rounded-full bg-slate-800/60 px-3 py-1 text-slate-300 border border-slate-700/80">
            <FiGitPullRequest className="h-3.5 w-3.5" />
            AI code review on PRs
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Featured real-world projects</span>
          <span>Choose one to start your portfolio track</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROJECT_COURSES.map((course) => (
            <Link
              key={course.id}
              to={`/course/${course.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 hover:border-brand-500/80 hover:bg-slate-900 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-50">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                    {course.tagline}
                  </p>
                </div>
                <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                  {course.difficulty}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <FiClock className="h-3 w-3" />
                  {course.durationWeeks} weeks
                </span>
                <span>{course.techStack.slice(0, 3).join(" · ")}</span>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">
                  {course.checkpoints.length} GitHub checkpoints
                </span>
                <span className="inline-flex items-center gap-1 text-brand-300 group-hover:text-brand-200">
                  Open project space
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

