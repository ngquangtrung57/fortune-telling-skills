#!/usr/bin/env python3
"""Convert a Tử Vi reading Markdown -> styled HTML -> PDF (Vietnamese-ready).

Usage:
    python3 build_report.py <input.md> <output_basename> [meta.json]

- Cover + page-footer text are taken from meta.json (so each profile is parameterized).
- An auto Table of Contents is generated wherever the markdown contains `[TOC]`,
  rendered as clickable internal links; headings also become PDF bookmarks/outline.
- Fonts: Noto Serif / DejaVu Serif fully cover Vietnamese diacritics.

meta.json schema (all optional, sensible defaults):
{
  "title_vi": "TỬ VI ĐẨU SỐ",
  "subtitle": "Zi Wei Dou Shu · Tử Vi Đẩu Số",
  "name": "...",
  "lines": ["dòng 1", "dòng 2", ...],   # cover meta lines under the name
  "seal": "LUẬN GIẢI TRỌN ĐỜI",
  "footer": "Tử Vi Đẩu Số · <Tên>"
}
"""
import sys
import json
import markdown
from weasyprint import HTML

DEFAULT_META = {
    "title_vi": "TỬ VI ĐẨU SỐ",
    "subtitle": "Zi Wei Dou Shu · Purple Star Astrology",
    "name": "",
    "lines": [],
    "seal": "LUẬN GIẢI TRỌN ĐỜI",
    "footer": "Tử Vi Đẩu Số",
}


def css(footer_text):
    return """
@page {
  size: A4;
  margin: 20mm 18mm 22mm 18mm;
  @bottom-center {
    content: \"""" + footer_text + """ · trang \" counter(page) \" / \" counter(pages);
    font-family: 'Noto Serif', 'DejaVu Serif', serif;
    font-size: 8.5pt; color: #8a7a52;
  }
}
@page :first { margin: 0; @bottom-center { content: none; } }

html { font-size: 11pt; }
body {
  font-family: 'Noto Serif', 'DejaVu Serif', Georgia, serif;
  color: #2a2a2a; line-height: 1.62; text-align: justify;
}

/* ---- Cover ---- */
.cover {
  page-break-after: always;
  height: 297mm; width: 100%;
  background: linear-gradient(150deg, #2a1a4a 0%, #3d2a63 38%, #5b3a7e 72%, #7d4f8c 100%);
  color: #f6eecf; position: relative; text-align: center;
  display: flex; flex-direction: column; justify-content: center; align-items: center;
}
.cover::before {
  content: "☆ ✦ ★ ✦ ☆"; position: absolute; top: 30mm; left: 0; right: 0;
  font-size: 18pt; letter-spacing: 10px; color: #d9b96e; opacity: .85;
}
.cover .stars-bottom {
  position: absolute; bottom: 26mm; left: 0; right: 0;
  font-size: 13pt; letter-spacing: 8px; color: #d9b96e; opacity: .8;
}
.cover h1 {
  font-size: 30pt; margin: 0 0 4mm; color: #f3e2a9; border: none;
  letter-spacing: 1px; text-shadow: 0 2px 12px rgba(0,0,0,.4);
}
.cover .subtitle { font-size: 14pt; color: #e8d8ff; margin-bottom: 16mm; letter-spacing: 2px; }
.cover .name {
  font-size: 22pt; color: #ffffff; font-weight: 700; margin: 0 0 2mm;
  padding: 0 0 3mm; border-bottom: 1px solid rgba(217,185,110,.5); display: inline-block;
}
.cover .meta { font-size: 11pt; color: #d9c7f2; line-height: 2; margin-top: 6mm; }
.cover .seal {
  margin-top: 14mm; font-size: 10pt; color: #d9b96e; letter-spacing: 3px; text-transform: uppercase;
}

/* ---- Typography ---- */
h1, h2, h3, h4 { font-family: 'Noto Serif', 'DejaVu Serif', serif; color: #3d2a63; line-height: 1.3; }
h1 { font-size: 20pt; margin: 18pt 0 8pt; bookmark-level: 1; }
h2 {
  font-size: 17pt; margin: 16pt 0 8pt; padding: 6pt 0 5pt 10pt;
  border-left: 5px solid #7d4f8c; background: linear-gradient(90deg,#f3edf9,transparent);
  page-break-after: avoid; bookmark-level: 2;
}
h3 { font-size: 13pt; margin: 13pt 0 5pt; color: #5b3a7e; page-break-after: avoid; bookmark-level: 3; }
h3::before { content: "✦ "; color: #c9a24a; }
h4 { font-size: 11.5pt; margin: 10pt 0 4pt; color: #6b4a7e; page-break-after: avoid; bookmark-level: 4; }
p { margin: 0 0 7pt; }
strong { color: #4a2e6e; }
em { color: #6b4a7e; }
ul, ol { margin: 4pt 0 9pt; padding-left: 20pt; }
li { margin: 2.5pt 0; }

blockquote {
  margin: 10pt 0; padding: 8pt 14pt; background: #faf6ef;
  border-left: 4px solid #c9a24a; color: #5a4a2a; font-style: italic;
}

table {
  border-collapse: collapse; width: 100%; margin: 10pt 0; font-size: 9.7pt;
  page-break-inside: avoid;
}
th { background: #3d2a63; color: #f3e2a9; padding: 6pt 8pt; text-align: left; font-weight: 600; }
td { padding: 5pt 8pt; border-bottom: 1px solid #e4dcec; vertical-align: top; }
tr:nth-child(even) td { background: #f8f5fb; }

hr { border: none; border-top: 1px solid #d8cfe6; margin: 14pt 0; }
code { background: #f0ebf6; padding: 1px 4px; border-radius: 3px; font-size: 9.5pt; }

/* ---- Clickable Table of Contents ---- */
.toc {
  page-break-after: always; background: #faf7fc; border: 1px solid #e4dcec;
  border-radius: 6px; padding: 10pt 18pt 14pt;
}
.toc::before {
  content: "MỤC LỤC"; display: block; font-family: 'Noto Serif', serif;
  font-size: 16pt; color: #3d2a63; font-weight: 700; letter-spacing: 2px;
  border-bottom: 2px solid #c9a24a; padding-bottom: 5pt; margin-bottom: 8pt;
}
.toc ul { list-style: none; padding-left: 0; margin: 0; }
.toc > ul > li { margin: 5pt 0; font-weight: 600; font-size: 11.5pt; }
.toc ul ul { padding-left: 16pt; margin: 2pt 0 4pt; }
.toc ul ul li { font-weight: 400; font-size: 10pt; color: #5b4a6e; }
.toc a { color: #4a2e6e; text-decoration: none; }
.toc a::after { content: leader('.') target-counter(attr(href), page); color: #b9a9c9; }

.disclaimer { font-size: 9pt; color: #8a7a52; font-style: italic; }

/* ---- Lá số grid (standard 12-palace chart for confirmation) ---- */
.laso { width: 100%; border-collapse: collapse; margin: 8pt 0 12pt; table-layout: fixed; page-break-inside: avoid; }
.laso td { border: 1px solid #b9a9c9; padding: 4pt 5pt; vertical-align: top; font-size: 7.7pt; line-height: 1.34; height: 44mm; }
.laso .cung { font-weight: 700; color: #3d2a63; font-size: 8.3pt; }
.laso .branch { float: right; color: #7d4f8c; font-weight: 700; }
.laso .age { color: #8a7a52; font-size: 6.8pt; }
.laso .main { color: #a4243b; font-weight: 700; font-size: 8.6pt; display: block; margin: 1pt 0; }
.laso .minor { color: #4a4a4a; }
.laso .lbl { color: #6b4a7e; font-size: 6.8pt; }
.laso .cur { background: #fbf3da; }
.laso .center {
  background: linear-gradient(150deg, #3d2a63, #5b3a7e); color: #ecdcff;
  vertical-align: middle; text-align: center; font-size: 8.6pt; line-height: 1.75;
}
.laso .center b { color: #f3e2a9; }
.laso .center .nm { font-size: 12pt; color: #fff; font-weight: 700; }
"""


def build(md_path, out_base, meta):
    with open(md_path, encoding="utf-8") as f:
        md_text = f.read()

    md = markdown.Markdown(
        extensions=["tables", "fenced_code", "toc", "sane_lists", "attr_list"],
        extension_configs={"toc": {"title": "", "toc_depth": "2-3"}},
    )
    body_html = md.convert(md_text)

    lines_html = "<br>\n".join(meta.get("lines", []))
    cover = f"""
    <div class="cover">
      <h1>{meta['title_vi']}</h1>
      <div class="subtitle">{meta['subtitle']}</div>
      <div class="name">{meta['name']}</div>
      <div class="meta">{lines_html}</div>
      <div class="seal">{meta['seal']}</div>
      <div class="stars-bottom">✦ ✦ ✦ ✦ ✦</div>
    </div>
    """

    html_doc = f"""<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8">
<title>{meta['title_vi']} — {meta['name']}</title>
<style>{css(meta['footer'])}</style></head>
<body>{cover}{body_html}</body></html>"""

    html_out = out_base + ".html"
    with open(html_out, "w", encoding="utf-8") as f:
        f.write(html_doc)
    print("wrote", html_out)

    pdf_out = out_base + ".pdf"
    HTML(string=html_doc, base_url=".").write_pdf(pdf_out)
    print("wrote", pdf_out)


if __name__ == "__main__":
    md_path = sys.argv[1]
    out_base = sys.argv[2]
    meta = dict(DEFAULT_META)
    if len(sys.argv) > 3:
        with open(sys.argv[3], encoding="utf-8") as f:
            meta.update(json.load(f))
    build(md_path, out_base, meta)
