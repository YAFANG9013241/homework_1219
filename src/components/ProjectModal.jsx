import { useEffect } from 'react';

export default function ProjectModal({ project, loading, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-animate relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉詳情視窗"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6L6 18" />
            <path d="M6 6l12 12" />
          </svg>
        </button>

        <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
              {project.category}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
              {project.year}
            </span>
            {project.status && (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                {project.status}
              </span>
            )}
            {loading && (
              <span className="text-slate-400">正在同步最新資料…</span>
            )}
          </div>

          <h2
            id="project-modal-title"
            className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {project.title}
          </h2>

          {project.role && (
            <p className="mt-1.5 text-sm font-medium text-slate-500">
              負責項目：{project.role}
            </p>
          )}

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            {project.description || project.summary}
          </p>

          {project.highlights?.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-slate-900">
                專案亮點
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.tags?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-700"
              >
                查看預覽（範例）
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                原始碼連結（範例）
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
            >
              關閉
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
