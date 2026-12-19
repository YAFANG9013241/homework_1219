# 個人作品集網站（React + Vite + FastAPI）

這是一個專為 **GitHub → Vercel** 設計的單一 Repo（Monorepo）個人作品集網站。

- **前端**：React + Vite + Tailwind CSS v4（清爽淺色系、RWD）
- **後端**：Python + FastAPI（Vercel Serverless Function）
- **資料與圖片（v1）**：`api/data/projects.json` 與 `public/images/`

---

## 專案結構

```text
├─ api/
│  ├─ index.py              # FastAPI 進入點（提供 /api/*）
│  └─ data/
│     └─ projects.json      # 作品資料（目前為範例佔位內容）
├─ public/
│  └─ images/               # 作品封面圖（可直接替換成你的截圖）
├─ src/
│  ├─ components/           # Navbar、FilterBar、ProjectCard、ProjectModal
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ index.html
├─ package.json
├─ vite.config.js           # 本機將 /api 代理到 http://127.0.0.1:8001
├─ requirements.txt         # Vercel 部署用精簡依賴（fastapi）
├─ requirements-dev.txt     # 本機開發用依賴（含 uvicorn）
└─ vercel.json              # Vercel 路由設定
```

---

## API 端點

| 方法 | 路徑 | 說明 |
| --- | --- | --- |
| `GET` | `/api/health` | 健康檢查與作品總數 |
| `GET` | `/api/categories` | 所有分類與技術標籤 |
| `GET` | `/api/projects` | 作品列表（支援 `?category=`、`?tag=`） |
| `GET` | `/api/projects/{slug}` | 單一作品詳細資料 |
| `GET` | `/api/docs` | FastAPI 自動產生的互動文件 |

---

## 本機開發啟動

請開**兩個終端機視窗**：

### 1. 啟動後端（FastAPI）

```powershell
# 若還沒建立虛擬環境：
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt

# 啟動 API 伺服器（http://127.0.0.1:8001；本機若 8000 被 Windows 保留可避開）
.\.venv\Scripts\uvicorn.exe api.index:app --reload --port 8001
```

### 2. 啟動前端（Vite）

> Windows PowerShell 若因執行原則無法執行 `npm`，請改用 `npm.cmd`。

```powershell
npm.cmd install
npm.cmd run dev
```

打開瀏覽器前往 `http://localhost:5173`，前端會自動透過 Vite proxy 串接後端 `/api/*`。

---

## 如何替換成你自己的內容

1. **作品資料**：編輯 `api/data/projects.json`（標題、分類、標籤、摘要、亮點、Demo/GitHub 連結）。
2. **封面圖片**：把圖片放到 `public/images/`，並在 JSON 的 `image` 欄位填 `/images/你的檔名.png`。
3. **個人介紹與名稱**：編輯 `src/App.jsx`、`src/components/Navbar.jsx` 與 `index.html`。

---

## 上傳 GitHub 與部署 Vercel

### 1. 推上 GitHub

在 GitHub 建立一個空的 Repository 後執行：

```powershell
git remote add origin https://github.com/你的帳號/你的repo名稱.git
git branch -M main
git push -u origin main
```

### 2. 部署到 Vercel

1. 登入 [Vercel](https://vercel.com) → **Add New… → Project**
2. 選擇剛剛推上去的 GitHub Repo → **Import**
3. 框架保持自動偵測 **Vite**（`vercel.json` 已設定好 `dist` 與 `/api/*` 路由）
4. 點擊 **Deploy**，完成後即可驗證：
   - 網頁首頁：`https://你的網域.vercel.app`
   - API 健康檢查：`https://你的網域.vercel.app/api/health`
   - API 互動文件：`https://你的網域.vercel.app/api/docs`

---

## v2 擴充建議（訪客上傳 / 投稿）

Vercel Serverless 環境為唯讀檔案系統且單次請求上限約 4.5MB。未來若要開放訪客上傳圖片或檔案，建議接入：
- **Supabase**（免費版同時提供 Postgres 資料庫 + Storage）或
- **Vercel Blob**（與 Vercel 同平台原生整合）

並加上登入驗證、檔案類型/大小限制與防濫用機制。
