import { useParams } from "react-router-dom";
import { PROJECT_COURSES } from "../data/courses";
import { CheckpointList } from "../components/course/CheckpointList";
import { GithubPanel } from "../components/course/GithubPanel";
import { FiArrowLeft, FiAward, FiCpu, FiLayers } from "react-icons/fi";
import { Link } from "react-router-dom";

export const CoursePage = () => {
  const { slug } = useParams();
  const course = PROJECT_COURSES.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="space-y-4">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-100"
        >
          <FiArrowLeft className="h-3 w-3" />
          Back to dashboard
        </Link>
        <p className="text-slate-200 text-sm">Course not found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-100"
        >
          <FiArrowLeft className="h-3 w-3" />
          Back to dashboard
        </Link>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-[11px] font-medium text-brand-200">
            <FiCpu className="h-3 w-3" />
            Real-world project · {course.techStack.join(" · ")}
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold text-slate-50">
            {course.title}
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl">
            {course.description}
          </p>

          <div className="flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 border border-slate-800">
              <FiLayers className="h-3 w-3 text-brand-300" />
              {course.checkpoints.length} checkpoints
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 border border-slate-800">
              {course.durationWeeks} week studio
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 border border-slate-800">
              <FiAward className="h-3 w-3 text-amber-300" />
              Portfolio-ready repo at the end
            </span>
          </div>
        </header>
      </div>

      <div className="grid gap-6 md:grid-cols-[2fr,1.3fr] items-start">
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 text-xs space-y-2">
            <div className="text-slate-200 font-semibold">
              What you&apos;ll walk away with
            </div>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              {course.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>

          <CheckpointList course={course} />
        </div>

        <GithubPanel course={course} />
      </div>
    </div>
  );
};

