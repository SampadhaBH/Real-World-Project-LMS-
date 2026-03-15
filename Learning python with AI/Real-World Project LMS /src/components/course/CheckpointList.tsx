import { FiCheckCircle, FiGitBranch } from "react-icons/fi";
import type { ProjectCourse } from "../../data/courses";

interface Props {
  course: ProjectCourse;
}

export const CheckpointList = ({ course }: Props) => {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>GitHub-driven checkpoints</span>
        <span>Each checkpoint expects a dedicated pull request.</span>
      </div>
      <div className="space-y-3">
        {course.checkpoints.map((cp, index) => (
          <div
            key={cp.id}
            className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-3 text-xs flex gap-3"
          >
            <div className="flex flex-col items-center pt-0.5">
              <div className="h-6 w-6 rounded-full bg-brand-600/20 flex items-center justify-center text-brand-300">
                <FiCheckCircle className="h-3.5 w-3.5" />
              </div>
              {index < course.checkpoints.length - 1 && (
                <div className="mt-1 h-full w-px bg-slate-800" />
              )}
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-50">
                    {cp.title}
                  </div>
                  <div className="text-slate-400">{cp.focus}</div>
                </div>
                <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                  Checkpoint {index + 1}
                </span>
              </div>
              <div className="mt-1 space-y-0.5">
                {cp.autoChecks.map((check) => (
                  <div
                    key={check}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-1 text-[11px] text-slate-300 border border-slate-800/80"
                  >
                    <FiGitBranch className="h-3 w-3 text-brand-300" />
                    <span>Auto-check: {check}</span>
                  </div>
                ))}
              </div>
              <div className="text-[11px] text-slate-500">
                When you open a PR for this checkpoint, we run CI against these
                checks and attach AI feedback to the diff.
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

