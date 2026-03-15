import { FiExternalLink, FiGitBranch, FiGitPullRequest } from "react-icons/fi";
import type { ProjectCourse } from "../../data/courses";

interface Props {
  course: ProjectCourse;
}

export const GithubPanel = ({ course }: Props) => {
  return (
    <section className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 text-xs">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="text-slate-200 font-semibold">
            GitHub-native workflow
          </div>
          <p className="text-slate-400 mt-0.5">
            Fork the template, work locally, push PRs. We handle evaluation.
          </p>
        </div>
      </div>

      <a
        href={course.githubTemplateUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950 px-3 py-2 text-xs text-slate-100 hover:border-brand-500 hover:text-brand-100 transition-colors"
      >
        <div className="flex flex-col">
          <span className="font-medium">Open GitHub template</span>
          <span className="text-slate-400">
            Creates a new repo in your account
          </span>
        </div>
        <FiExternalLink className="h-4 w-4" />
      </a>

      <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-300">
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 space-y-1.5">
          <div className="inline-flex items-center gap-1 text-slate-200">
            <FiGitPullRequest className="h-3.5 w-3.5 text-brand-300" />
            <span className="font-medium">AI code review</span>
          </div>
          <p className="text-slate-400">
            Every pull request gets line-by-line AI analysis plus rubric-based
            scoring for this project.
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 space-y-1.5">
          <div className="inline-flex items-center gap-1 text-slate-200">
            <FiGitBranch className="h-3.5 w-3.5 text-emerald-300" />
            <span className="font-medium">Auto evaluation</span>
          </div>
          <p className="text-slate-400">
            CI workflows run tests, linters, and scenario checks for each
            checkpoint branch.
          </p>
        </div>
      </div>
    </section>
  );
};

