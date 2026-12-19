import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import FilterBar from './components/FilterBar.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ProjectModal from './components/ProjectModal.jsx';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedTag, setSelectedTag] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeProject, setActiveProject] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const [totalProjects, setTotalProjects] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const res = await fetch('/api/categories', { signal: controller.signal });
        if (!res.ok) throw new Error('無法取得分類清單');
        const data = await res.json();
        setCategories(data.categories ?? []);
        setTags(data.tags ?? []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err);
        }
      }
    }

    loadCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== '全部') params.set('category', selectedCategory);
        if (selectedTag) params.set('tag', selectedTag);

        const query = params.toString();
        const res = await fetch(query ? `/api/projects?${query}` : '/api/projects', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('無法載入作品資料，請確認 FastAPI 後端是否正常啟動。');
        const data = await res.json();
        setProjects(data.items ?? []);
        if (selectedCategory === '全部' && !selectedTag) {
          setTotalProjects(data.total ?? 0);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || '載入作品時發生錯誤。');
        }
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
    return () => controller.abort();
  }, [selectedCategory, selectedTag]);

  async function handleOpenProject(project) {
    setActiveProject(project);
    setModalLoading(true);
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(project.slug)}`);
      if (res.ok) {
        const detail = await res.json();
        setActiveProject(detail);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setModalLoading(false);
    }
  }

  function handleResetFilters() {
    setSelectedCategory('全部');
    setSelectedTag('');
  }

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-16 sm:py-22">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1 text-xs font-medium text-blue-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              v1 範例骨架 · 可直接替換為你的個人內容
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              用 Python 與現代前端，
              <br className="hidden sm:block" />
              打造清晰好用的作品集。
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              這是專為 <strong>GitHub → Vercel</strong> 流程設計的前後端分離個人作品集。
              前端採用 React + Vite + Tailwind CSS，後端由 Python FastAPI 提供資料 API；
              目前展示佔位資料，之後只要修改 <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-sm text-slate-800">api/data/projects.json</code> 即可更新內容。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-slate-800"
              >
                瀏覽作品
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="/api/health"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                檢查 API 狀態
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-8 sm:max-w-lg sm:gap-8">
            <div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {totalProjects || projects.length}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                範例作品
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {categories.length || '—'}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                作品分類
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {tags.length || '—'}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                技術標籤
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-20">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                精選作品
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                可透過上方分類與技術標籤即時向 FastAPI 篩選，點擊卡片查看詳情。
              </p>
            </div>
          </div>

          <FilterBar
            categories={categories}
            tags={tags}
            selectedCategory={selectedCategory}
            selectedTag={selectedTag}
            onSelectCategory={setSelectedCategory}
            onSelectTag={setSelectedTag}
            onReset={handleResetFilters}
            totalCount={projects.length}
          />

          {error && (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
              <strong className="font-semibold">載入失敗：</strong>
              {error}
            </div>
          )}

          {loading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="aspect-[16/10] animate-pulse bg-slate-200/70" />
                  <div className="space-y-3 p-5">
                    <div className="h-4 w-20 animate-pulse rounded-full bg-slate-200/70" />
                    <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200/70" />
                    <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="text-base font-medium text-slate-800">
                找不到符合條件的作品
              </p>
              <p className="mt-1.5 text-sm text-slate-500">
                試著切換其他分類，或清除目前的技術標籤篩選。
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 cursor-pointer rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                顯示全部作品
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onOpen={handleOpenProject}
                />
              ))}
            </div>
          )}
        </section>

        {/* Architecture & Roadmap Section */}
        <section
          id="about"
          className="mt-20 scroll-mt-20 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-10"
        >
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Architecture
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                為什麼這樣設計？
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                以單一 GitHub Repo 整合前後端，讓你用最少的設定就能部署到 Vercel，並保留未來擴充空間。
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:col-span-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <h3 className="text-sm font-semibold text-slate-900">
                  v1 零外部成本上線
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  圖片直接放 <code className="rounded bg-white px-1.5 py-0.5 text-xs text-slate-800">public/images/</code>，作品資料由 FastAPI 讀取 JSON，免申請資料庫帳號。
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <h3 className="text-sm font-semibold text-slate-900">
                  Vercel 原生路由整合
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs text-slate-800">/api/*</code> 自動交給 Python Serverless Function，其餘頁面交給 Vite 靜態資源。
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:col-span-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  v2 擴充預留：訪客投稿與圖片上傳
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  之後如果想開放訪客上傳檔案或留言附圖，只要把後端資料層換成 <strong>Supabase（Postgres + Storage）</strong> 或 <strong>Vercel Blob</strong>，並加上檔案大小與驗證防護即可，前端幾乎不用重寫。
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 個人作品集（範例佔位文字，可自由替換）</p>
          <p className="flex items-center gap-2 text-xs text-slate-400">
            <span>React</span>
            <span>·</span>
            <span>Vite</span>
            <span>·</span>
            <span>Tailwind CSS</span>
            <span>·</span>
            <span>FastAPI</span>
            <span>·</span>
            <span>Vercel</span>
          </p>
        </div>
      </footer>

      <ProjectModal
        project={activeProject}
        loading={modalLoading}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
