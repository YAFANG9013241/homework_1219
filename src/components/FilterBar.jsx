export default function FilterBar({
  categories,
  tags,
  selectedCategory,
  selectedTag,
  onSelectCategory,
  onSelectTag,
  onReset,
  totalCount,
}) {
  const hasFilter = selectedCategory !== '全部' || selectedTag !== '';

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {['全部', ...categories].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs shadow-blue-600/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span>
            顯示 <strong className="font-semibold text-slate-900">{totalCount}</strong> 件作品
          </span>
          {hasFilter && (
            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50"
            >
              清除篩選
            </button>
          )}
        </div>
      </div>

      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3.5">
          <span className="mr-1.5 text-xs font-medium text-slate-400">標籤：</span>
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectTag(active ? '' : tag)}
                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                # {tag}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
