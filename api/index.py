from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Query

app = FastAPI(
    title="個人作品集 API",
    description="搭配 React + Vite 前端與 Vercel Serverless 部署的 FastAPI 後端。",
    version="1.0.0",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json",
)

DATA_FILE = Path(__file__).resolve().parent / "data" / "projects.json"


def load_projects() -> list[dict[str, Any]]:
    if not DATA_FILE.exists():
        return []
    with DATA_FILE.open("r", encoding="utf-8") as file:
        data = json.load(file)
    if not isinstance(data, list):
        return []
    return data


@app.get("/api/health")
def health_check() -> dict[str, Any]:
    projects = load_projects()
    return {
        "status": "ok",
        "service": "portfolio-api",
        "projectCount": len(projects),
    }


@app.get("/api/categories")
def get_categories() -> dict[str, list[str]]:
    projects = load_projects()
    categories: list[str] = []
    tags: list[str] = []

    for project in projects:
        category = project.get("category")
        if category and category not in categories:
            categories.append(category)
        for tag in project.get("tags", []):
            if tag and tag not in tags:
                tags.append(tag)

    return {
        "categories": categories,
        "tags": sorted(tags),
    }


@app.get("/api/projects")
def list_projects(
    category: str | None = Query(default=None, description="依作品分類篩選"),
    tag: str | None = Query(default=None, description="依技術標籤篩選"),
) -> dict[str, Any]:
    projects = load_projects()

    if category and category != "全部":
        target_cat = category.strip().lower()
        projects = [
            p for p in projects if str(p.get("category", "")).strip().lower() == target_cat
        ]

    if tag:
        target_tag = tag.strip().lower()
        projects = [
            p
            for p in projects
            if any(str(t).strip().lower() == target_tag for t in p.get("tags", []))
        ]

    return {
        "items": projects,
        "total": len(projects),
    }


@app.get("/api/projects/{slug}")
def get_project(slug: str) -> dict[str, Any]:
    projects = load_projects()
    for project in projects:
        if project.get("slug") == slug:
            return project
    raise HTTPException(status_code=404, detail="找不到這個作品")
