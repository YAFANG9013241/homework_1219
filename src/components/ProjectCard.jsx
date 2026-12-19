export default function ProjectCard({ project, onOpen }) {
  const visibleTags = project.tags?.slice(0, 3) ?? [];
  const extraCount = (project.tags?.length ?? 0) - visibleTags.length;

  return (
    <article
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      role="button"
      tabIndex={0}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-blue-700 shadow-2xs backdrop-blur-xs">
            精選範例
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-medium text-blue-700">
            {project.category}
          </span>
          <span className="font-medium text-slate-400">{project.year}</span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {project.summary}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                +{extraCount}
              </span>
            )}
          </div>

          <span
            aria-hidden="true"
            className="text-sm text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600"
          >
            →
          </span>
        </div>
      </div>
    </article>
  );
}
