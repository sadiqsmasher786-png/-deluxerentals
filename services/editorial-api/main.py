from __future__ import annotations

import os
import re
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

ROOT = Path(__file__).resolve().parents[2]
ARTICLES_DIR = ROOT / "content" / "articles"
FRONTMATTER = re.compile(r"^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$")

app = FastAPI(
    title="Estate Insights Editorial API",
    description="Read-only catalog of published Pakistan property research. The public website is the Next.js app deployed on Vercel.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


def parse_frontmatter(source: str) -> tuple[dict[str, str], str]:
    match = FRONTMATTER.match(source)
    if not match:
        raise ValueError("Article is missing frontmatter")

    metadata: dict[str, str] = {}
    for line in match.group(1).splitlines():
        separator = line.find(":")
        if separator == -1:
            continue
        metadata[line[:separator].strip()] = line[separator + 1 :].strip()
    return metadata, match.group(2).strip()


def load_articles() -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    if not ARTICLES_DIR.exists():
        return items

    for path in sorted(ARTICLES_DIR.glob("*.mdx")):
        metadata, body = parse_frontmatter(path.read_text(encoding="utf-8"))
        items.append(
            {
                "slug": path.stem,
                "title": metadata.get("title", path.stem),
                "description": metadata.get("description", ""),
                "author": metadata.get("author", "Estate Insights research desk"),
                "date": metadata.get("date", ""),
                "category": metadata.get("category", "Property"),
                "kind": metadata.get("kind", "Article"),
                "wordCount": str(len(body.split())),
            }
        )
    return items


@app.get("/health")
def health() -> dict[str, bool]:
    return {"ok": True}


@app.get("/articles")
def list_articles() -> dict[str, object]:
    return {"articles": load_articles()}


@app.get("/articles/{slug}")
def get_article(slug: str) -> dict[str, str]:
    path = ARTICLES_DIR / f"{slug}.mdx"
    if not path.exists():
        raise HTTPException(status_code=404, detail="Article not found")
    metadata, body = parse_frontmatter(path.read_text(encoding="utf-8"))
    return {
        "slug": slug,
        "title": metadata.get("title", slug),
        "description": metadata.get("description", ""),
        "author": metadata.get("author", "Estate Insights research desk"),
        "date": metadata.get("date", ""),
        "category": metadata.get("category", "Property"),
        "kind": metadata.get("kind", "Article"),
        "body": body,
    }


@app.get("/resources")
def resources() -> dict[str, object]:
    return {
        "marketplace": {
            "name": "Milkiyat",
            "url": "https://milkiyat.com/",
            "about": "https://milkiyat.com/about",
            "role": "Pakistan property marketplace used when readers need live listings and verified agents.",
        }
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=int(os.environ.get("PORT", "8000")), reload=True)
