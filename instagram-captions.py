#!/usr/bin/env python3
"""
ByteNesia Instagram Caption Generator
=====================================
Baca semua artikel blog, generate caption + hashtag siap copy-paste ke Instagram.

Usage:
    python instagram-captions.py              # Generate semua caption
    python instagram-captions.py --list        # List semua artikel
    python instagram-captions.py --next        # Artikel berikutnya yang belum dipost
    python instagram-captions.py --posted 5    # Tandai artikel ke-5 sudah dipost
"""

import os
import re
import json
import sys
from pathlib import Path
from datetime import datetime

BLOG_DIR = Path(__file__).parent / "src" / "content" / "blog"
POSTED_FILE = Path(__file__).parent / "instagram-posted.json"
CAPTIONS_DIR = Path(__file__).parent / "instagram-captions"

# Hashtag sets per category
HASHTAGS = {
    "AI": [
        "#AI", "#ArtificialIntelligence", "#MachineLearning", "#DeepLearning",
        "#TeknologiAI", "#Teknologi", "#Sains", "#Inovasi", "#Digital",
        "#TechNews", "#AITools", "#OpenSource", "#Python", "#Coding",
        "#IndonesiaTech", "#TechIndonesia", "#KomunitasTech"
    ],
    "Keamanan": [
        "#CyberSecurity", "#KeamananSiber", "#InfoSec", "#Hacking",
        "#EthicalHacking", "#SecurityTips", "#PrivacyProtection",
        "#Teknologi", "#Digital", "#TechNews", "#OpenSource",
        "#IndonesiaTech", "#TechIndonesia", "#KomunitasTech"
    ],
    "Homelab": [
        "#Homelab", "#SelfHosted", "#HomeServer", "#NAS",
        "#Docker", "#Linux", "#Networking", "#DIYTech",
        "#Teknologi", "#TechNews", "#OpenSource", "#SelfHosted",
        "#IndonesiaTech", "#TechIndonesia", "#KomunitasTech"
    ],
    "Default": [
        "#Teknologi", "#Tech", "#Digital", "#TechNews",
        "#Tutorial", "#Tips", "#Indonesia", "#TechIndonesia",
        "#IndonesiaTech", "#KomunitasTech", "#OpenSource"
    ]
}

CATEGORY_MAP = {
    "AI": "AI",
    "Keamanan": "Keamanan",
    "Security": "Keamanan",
    "Homelab": "Homelab",
    "Networking": "Homelab",
    "Tips": "Default",
    "Tutorial": "Default",
}


def parse_frontmatter(content):
    """Parse YAML frontmatter dari markdown."""
    match = re.match(r'^---\n(.*?)\n---', content, re.DOTALL)
    if not match:
        return {}
    
    fm = {}
    for line in match.group(1).split('\n'):
        if ':' in line:
            key, val = line.split(':', 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            # Parse arrays
            if val.startswith('['):
                val = [v.strip().strip('"').strip("'") for v in val.strip('[]').split(',')]
            fm[key] = val
    return fm


def get_hashtags(category, tags):
    """Get relevant hashtags berdasarkan category dan tags."""
    cat_key = CATEGORY_MAP.get(category, "Default")
    hashtags = HASHTAGS.get(cat_key, HASHTAGS["Default"])
    
    # Tambah hashtag dari tags
    if isinstance(tags, list):
        for tag in tags:
            tag_clean = tag.strip().lower().replace(' ', '')
            if tag_clean and tag_clean not in [h.lower().strip('#') for h in hashtags]:
                hashtags.append(f"#{tag_clean}")
    
    return hashtags


def generate_caption(article_num, total, fm):
    """Generate Instagram caption yang menarik."""
    title = fm.get('title', 'Untitled')
    description = fm.get('description', '')
    tags = fm.get('tags', [])
    category = fm.get('category', 'Default')
    
    hashtags = get_hashtags(category, tags)
    hashtag_str = ' '.join(hashtags[:20])  # Max 20 hashtags
    
    caption = f"""{title}

{description}

Baca lengkap di bio link!
bytenesia.afrizalab.my.id/blog

{hashtag_str}"""
    
    return caption


def load_posted():
    """Load daftar artikel yang sudah dipost."""
    if POSTED_FILE.exists():
        with open(POSTED_FILE, 'r') as f:
            return json.load(f)
    return {"posted": [], "last_updated": None}


def save_posted(data):
    """Simpan daftar artikel yang sudah dipost."""
    data["last_updated"] = datetime.now().isoformat()
    with open(POSTED_FILE, 'w') as f:
        json.dump(data, f, indent=2)


def get_articles():
    """Baca semua artikel dan return list."""
    articles = []
    for md_file in sorted(BLOG_DIR.glob("*.md")):
        with open(md_file, 'r', encoding='utf-8') as f:
            content = f.read()
        fm = parse_frontmatter(content)
        if fm:
            articles.append({
                "slug": md_file.stem,
                "file": md_file.name,
                **fm
            })
    return articles


def cmd_list():
    """List semua artikel."""
    articles = get_articles()
    posted_data = load_posted()
    posted_set = set(posted_data.get("posted", []))
    
    print(f"\n{'='*60}")
    print(f"  ByteNesia Instagram Caption Generator")
    print(f"  Total: {len(articles)} artikel | Dipost: {len(posted_set)}")
    print(f"{'='*60}\n")
    
    for i, art in enumerate(articles, 1):
        status = "✅" if art['slug'] in posted_set else "⬜"
        title = art.get('title', 'Untitled')
        date = art.get('date', '?')
        print(f"  {status} {i:2d}. {title}")
        print(f"      Slug: {art['slug']} | Date: {date}")
        print()


def cmd_next():
    """Tampilkan artikel berikutnya yang belum dipost."""
    articles = get_articles()
    posted_data = load_posted()
    posted_set = set(posted_data.get("posted", []))
    
    next_art = None
    for art in articles:
        if art['slug'] not in posted_set:
            next_art = art
            break
    
    if not next_art:
        print("\nSemua artikel sudah dipost!")
        return
    
    idx = articles.index(next_art) + 1
    total = len(articles)
    remaining = len([a for a in articles if a['slug'] not in posted_set])
    
    print(f"\n{'='*60}")
    print(f"  Artikel #{idx}/{total} | {remaining} belum dipost")
    print(f"{'='*60}")
    
    caption = generate_caption(idx, total, next_art)
    print(f"\n📋 CAPTION (copy-paste ke Instagram):\n")
    print(caption)
    print(f"\n{'='*60}")
    print(f"  Untuk tandai sudah dipost: python instagram-captions.py --posted {idx}")
    print(f"{'='*60}\n")


def cmd_posted(num):
    """Tandai artikel sudah dipost."""
    articles = get_articles()
    if num < 1 or num > len(articles):
        print(f"Invalid number. Max: {len(articles)}")
        return
    
    slug = articles[num - 1]['slug']
    posted_data = load_posted()
    
    if slug not in posted_data["posted"]:
        posted_data["posted"].append(slug)
        save_posted(posted_data)
        print(f"✅ Artikel #{num} '{articles[num-1].get('title', '')}' ditandai sudah dipost.")
    else:
        print(f"Artikel #{num} sudah dipost sebelumnya.")


def cmd_export():
    """Export semua caption ke folder."""
    articles = get_articles()
    CAPTIONS_DIR.mkdir(exist_ok=True)
    
    for i, art in enumerate(articles, 1):
        caption = generate_caption(i, len(articles), art)
        out_file = CAPTIONS_DIR / f"{i:02d}-{art['slug']}.txt"
        with open(out_file, 'w', encoding='utf-8') as f:
            f.write(caption)
    
    print(f"✅ {len(articles)} caption exported ke {CAPTIONS_DIR}/")


if __name__ == "__main__":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    
    if "--list" in sys.argv:
        cmd_list()
    elif "--next" in sys.argv:
        cmd_next()
    elif "--posted" in sys.argv:
        idx = sys.argv.index("--posted")
        if idx + 1 < len(sys.argv):
            cmd_posted(int(sys.argv[idx + 1]))
        else:
            print("Usage: --posted <number>")
    elif "--export" in sys.argv:
        cmd_export()
    else:
        cmd_next()
