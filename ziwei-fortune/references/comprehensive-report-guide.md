# Comprehensive Vietnamese Report Mode — Hướng dẫn xuất bản lá số chi tiết

This reference governs the **deluxe comprehensive reading** workflow: a long-form,
multi-domain, multi-timespan Tử Vi report delivered as a polished **Vietnamese PDF**.
It supplements (does not replace) `calculation-rules.md` and `interpretation-guide.md`.

> Trigger this mode when the user asks for a "comprehensive / detailed / full" reading,
> a PDF/printable report, or explicitly references the deluxe format below.

---

## 0. Output policy (HARD RULES)

1. **One final deliverable, in Vietnamese.** You may reason, orchestrate sub-agents, and
   draft in English internally, but the **final MD + HTML + PDF must be entirely in
   Vietnamese** with correct diacritics. Do not ship an English version.
2. **Open with the standard chart (lá số), not JSON.** The very first content section must
   render the 12-palace chart in the traditional grid (see §2) so the user can **confirm
   their data is correct** before reading the interpretation.
3. **Clickable navigation.** Include an auto Table of Contents (`Mục Lục`) + PDF bookmarks.
4. **Balanced & frank, not flattering.** Obey the forbidden-expression list in
   `interpretation-guide.md` §7 (no death predictions, no absolutes, no fear language) — but read
   that as an ethical floor, **not** a reason to only praise. Follow **`interpretation-guide.md`
   §6.5**: every palace gets its genuine strength *and* its genuine weakness/cost, stated plainly
   and neutrally with chart evidence; brightness and Tuần/Triệt/sát stars reported at real weight;
   no across-the-board "bright future" tone. The overview and the "guesses" section must include
   real, recognizable shortcomings, not just strengths.
5. **The example files are FORMAT templates only — never a source of content or voice.**
   `assets/laso_example.html`, `MEMORY.example.md`, and any prior delivered report exist **only** to
   show layout, section order, and HTML/grid structure. Do **NOT** copy their sentences, their
   interpretations, their adjectives, or their writing voice into a new report. Derive every line
   afresh from **this** chart's actual stars. Two charts that share a cách cục (e.g. two
   Sát–Phá–Tham charts) must still read differently — actively contrast this individual against the
   generic archetype (what makes *this* chart specific: which stars are added, brightness, palace
   positions, Tứ Hóa landing, Tuần/Triệt, cục–mệnh relation), rather than reusing stock archetype prose.
6. **Diacritics discipline (avoid the Tỵ/Tý trap).** When you hand the chart to sub-agents,
   write the 12 branches with FULL Vietnamese diacritics — never bare ASCII. `Ty` is ambiguous
   between **Tỵ** (Snake) and **Tý** (Rat), two *different* palaces; agents will guess wrong and
   misplace Mệnh. Same care for Ngọ, Dậu, Sửu, Dần, etc. After assembling, grep the draft for
   each branch and verify it matches the chart (e.g. confirm where Mệnh actually sits) before
   building the PDF. Also strip any leaked agent preamble ("I'll write…", "Tôi sẽ viết…") by
   slicing each section from its first `##` heading.

---

## 0.1 Standard Operating Procedure (deterministic, reproducible)

Every time you are handed a chart (a JSON chart, a tuvi.vn export, or a cached profile in
`MEMORY.md`), follow this **exact numbered checklist verbatim** so every profile yields the
identical end-to-end pipeline and output format. Do not skip, reorder, or improvise steps.

**STEP 0 — Obtain & validate the chart.**
First ensure you have a pre-cast chart. The preferred source is **tinhmenhdo.com** (`Tử Vi / Tứ
Trụ` → *thế giới theo vị trí sinh*): ask the user to enter their birth date, exact time, gender and
birth location there and paste back the full lá số (12 palaces with main/minor stars, brightness,
Tứ Hóa, Tuần/Triệt, Đại Vận / Lưu Niên labels). Use that chart verbatim; only hand-cast (per
`calculation-rules.md`) if the user cannot supply one. Then validate:
Compute the natal Tứ Hóa from the birth-year stem, and the 2026 (viewing-year) Lưu Tứ Hóa,
using the year-stem → Tứ Hóa table in **§4.1**. Cross-check both against the chart's pre-placed
Hóa stars and its `L.` (Lưu) stars. Report a **match %** (e.g. "natal Tứ Hóa khớp 100%, Lưu Tứ
Hóa 2026 khớp các sao L.") before proceeding. If the match is poor, recheck the birth data or
the source chart before continuing — never build a report on an inconsistent chart.

**STEP 1 — Build the standard lá-số grid.**
Emit the 12-palace chart as a raw HTML block named `laso_<name>.html` built from the JSON, using
the fixed địa bàn layout documented in **§2** (copy the structure of `assets/laso_example.html`).
Mark the **current decade** cell with `class="cur"`. Fill the center identity panel
(`class="center"`) with: name, dương lịch + giờ, âm lịch + can-chi, giới tính + ĐV direction,
bản mệnh nạp âm, ngũ hành cục, mệnh chủ / thân chủ, vị trí Mệnh & Thân, vị trí Tuần/Triệt.

**STEP 2 — Write `meta_<name>.json`** for the cover/footer, using the schema in **§5**
(`name`, `lines[]`, `footer`).

**STEP 3 — Run the multi-agent Workflow ("ultracode") — 17 agents.**
Fan out the writing into **17 agents = 9 life-domain agents + 5 time-span agents + 3 synthesis
agents**. Each agent receives the FULL chart **with FULL Vietnamese diacritics** (never bare ASCII
branch names — see the Tỵ/Tý trap in §0 rule 6), the `interpretation-guide.md` rules, and the
Vietnamese-output rule (§0 rule 1). Each agent returns Markdown that **starts at a `##` heading**.
Use `references/workflow-template.js` as the canonical, parameterized script.

The exact sections:

- **9 life-domain agents (Phần B):**
  1. `core` — `## Cung Mệnh & Tam Phương Tứ Chính`
  2. `career` — `## Sự Nghiệp (Quan Lộc)`
  3. `wealth` — `## Tài Lộc (Tài Bạch & Điền Trạch)`
  4. `love` — `## Tình Duyên & Hôn Nhân (Phu Thê)`
  5. `health` — `## Sức Khỏe (Tật Ách)`
  6. `fortune` — `## Phúc Đức (Nội Tâm & Hưởng Thụ)`
  7. `family` — `## Gia Đạo (Phụ Mẫu · Huynh Đệ · Tử Tức)`
  8. `social` — `## Di Chuyển & Giao Tế (Thiên Di & Nô Bộc)`
  9. `sihua` — `## Tứ Hóa & Cách Cục Tổng Thể`
- **5 time-span agents (Phần C):**
  1. `t_decade` — `## Đại Vận Hiện Tại`
  2. `t_year` — `## Lưu Niên (năm nay) & Nhịp Tháng`
  3. `t_5yr` — `## Triển Vọng 5 Năm`
  4. `t_10yr` — `## Triển Vọng 10 Năm`
  5. `t_far` — `## Vận Trình Trung – Hậu Vận (35–64+)`
- **3 synthesis agents:**
  1. `front` — `## Tổng Quan (Tóm Tắt)` (executive overview, At-a-Glance table, top strengths / growth edges)
  2. `guess` — `## Những Điều Đoán Về Bạn` (the trust-building cold-read, see §3)
  3. `back` — `## Chiến Lược & Lời Khuyên` (back strategy: roadmap, favorable directions, closing + disclaimer)

**STEP 4 — Assemble.**
For each returned section, **strip any leaked agent preamble** by slicing from its first `##`
heading (drop lines like "I'll write…", "Tôi sẽ viết…", "Dưới đây là…"). **Verify branch
diacritics**: grep the assembled draft to confirm Mệnh sits at the correct branch, and guard
**both directions** of the Tỵ/Tý mistake (grep that Mệnh is NOT misplaced at the wrong branch, and
that the right branch is NOT mislabeled). Then concatenate in the **fixed Part A–D order** (§1)
with `[TOC]` first, and the lá-số grid + the confirm note near the top.

**STEP 5 — Build the PDF.**
Run: `python3 scripts/build_report.py <report.md> <out_basename> meta_<name>.json`
→ produces `<out_basename>.html` and `<out_basename>.pdf` (clickable Mục Lục + PDF bookmarks).

**STEP 6 — Verify.**
Render the cover + Mục Lục + lá-số grid + a body page to PNG (`pip install pypdfium2`) and confirm
visually. Grep the final output for English/preamble leaks and for chart errors (branch
misplacement) before delivering. Only deliver once the chart, language, and layout all check out.

---

## 1. Report structure (fixed order)

```
[Cover page]                      ← from meta.json (name + birth summary, Vietnamese)
Mục Lục                           ← [TOC] marker; clickable, with page numbers
# Phần A · Lá Số & Tổng Quan
  ## Lá Số Chuẩn (xác nhận thông tin)   ← the 12-palace grid (§2) + a confirm note
  ## Tổng Quan (Tóm tắt)                ← executive brief: who this person is, At-a-Glance table,
                                          top strengths / growth edges
  ## Những Điều Đoán Về Bạn             ← trust-building "cold read" (§3): personality, family, friends
# Phần B · Luận Giải 12 Cung
  ## Cung Mệnh & Tam phương tứ chính
  ## Sự Nghiệp (Quan Lộc)  ## Tài Lộc (Tài Bạch + Điền Trạch)
  ## Tình Duyên & Hôn Nhân (Phu Thê)  ## Sức Khỏe (Tật Ách)
  ## Phúc Đức (Nội tâm)  ## Gia Đạo (Phụ Mẫu, Huynh Đệ, Tử Tức)
  ## Di Chuyển & Giao Tế (Thiên Di + Nô Bộc)  ## Tứ Hóa & Cách Cục Tổng Thể
# Phần C · Vận Trình Theo Thời Gian
  ## Đại Vận hiện tại  ## Lưu Niên năm nay (+ nhịp tháng)  ## Triển vọng 5 năm
  ## Triển vọng 10 năm  ## Vận trình trung–hậu vận (35–64+)
# Phần D · Chiến Lược & Lời Khuyên
  ## Lộ trình & thời điểm  ## Phương hướng thuận lợi  ## Lời kết + miễn trừ
```

Default depth = **comprehensive** (~50–60 pages). Guess tone = **balanced** (specific but
measured) unless the user requests bolder/gentler.

---

## 2. Standard lá-số grid (the confirmation chart)

Tử Vi uses a **fixed địa bàn**: the 12 earthly branches never move from these cells of a
4×4 grid; the inner 2×2 is the identity panel. Emit it as a **raw HTML block** in the
markdown (the converter passes HTML through and styles `.laso`):

```
┌──────┬──────┬──────┬──────┐
│  Tỵ  │  Ngọ │  Mùi │ Thân │   ← row 1
├──────┼──────┴──────┼──────┤
│ Thìn │             │  Dậu │   ← row 2 (center = colspan 2, rowspan 2)
├──────┤   [CENTER]  ├──────┤
│  Mão │  identity   │ Tuất │   ← row 3
├──────┼──────┬──────┼──────┤
│  Dần │  Sửu │  Tý  │  Hợi │   ← row 4
└──────┴──────┴──────┴──────┘
```

Each palace cell shows, in this order:
`<span class="cung">CUNG NAME</span><span class="branch">Chi</span>` , then
`<span class="age">ĐV start–end</span>`, then `<span class="main">main stars (brightness) · Hóa…</span>`,
then `<span class="minor">notable phụ/sát stars</span>`, then
`<span class="lbl">longevity · ĐV/LN label · Th.month</span>`.
Mark the **current decade** cell with `class="cur"`. The center panel uses `class="center"`
and lists: name, dương-lịch + giờ, âm-lịch + can-chi (năm/tháng/ngày/giờ), giới tính (Âm/Dương Nam/Nữ
+ chiều đại vận), bản mệnh nạp âm, ngũ hành cục, mệnh chủ / thân chủ, vị trí Mệnh & Thân, vị trí Tuần/Triệt.

A complete, correct worked example is committed at **`assets/laso_example.html`** — copy its
structure. After the grid, add one line:
> *Vui lòng kiểm tra thông tin trên. Nếu có sai sót về ngày/giờ sinh hoặc giới tính, hãy báo lại để lập lại lá số.*

CSS classes (`.laso .cung/.branch/.age/.main/.minor/.lbl/.cur/.center`) live in
`scripts/build_report.py`.

---

## 3. "Những Điều Đoán Về Bạn" — the trust-building guesses

Place near the front. The goal is **specific, recognizable observations** that make the
reader feel seen, drawn strictly from chart evidence (cite the star quietly). Cover:
- **Tính cách ẩn** — read Mệnh main stars + any Địa Không / Địa Kiếp / Tuần / Triệt for the "inner vs outer self".
- **Mẹ / gia đình** — Phụ Mẫu (Thái Âm = mẹ; Thái Dương = cha) + any natal Hóa Kỵ there.
- **Bạn bè / quý nhân** — Nô Bộc (Sun/Lương/Lộc Tồn = elder mentors; Không/Hư = draining ties).
- **Tình duyên** — Phu Thê + Đào Hoa/Hồng Loan placement + Tuần/Triệt timing.
- **Đường xa / lập nghiệp xa quê** — Thiên Di (Thất Sát/Mã = proves self away from home).
Tone = balanced: be concrete but use "có xu hướng / thường / dường như", never deterministic.
End by inviting confirmation ("điều nào đúng/chưa đúng") to deepen rapport.

---

## 4. Timing methods (for Phần C)

### 4.1 Annual four transformations (Lưu Tứ Hóa) — the strongest annual tool
Year stem → which star carries Lộc/Quyền/Khoa/Kỵ that year. **Last digit of the Gregorian
year → Thiên Can:** 4→Giáp, 5→Ất, 6→Bính, 7→Đinh, 8→Mậu, 9→Kỷ, 0→Canh, 1→Tân, 2→Nhâm, 3→Quý.

| Can | Hóa Lộc | Hóa Quyền | Hóa Khoa | Hóa Kỵ |
|-----|---------|-----------|----------|--------|
| Giáp | Liêm Trinh | Phá Quân | Vũ Khúc | Thái Dương |
| Ất   | Thiên Cơ  | Thiên Lương | Tử Vi | Thái Âm |
| Bính | Thiên Đồng | Thiên Cơ | Văn Xương | Liêm Trinh |
| Đinh | Thái Âm | Thiên Đồng | Thiên Cơ | Cự Môn |
| Mậu  | Tham Lang | Thái Âm | Hữu Bật | Thiên Cơ |
| Kỷ   | Vũ Khúc | Tham Lang | Thiên Lương | Văn Khúc |
| Canh | Thái Dương | Vũ Khúc | Thái Âm | Thiên Đồng |
| Tân  | Cự Môn | Thái Dương | Văn Khúc | Văn Xương |
| Nhâm | Thiên Lương | Tử Vi | Tả Phụ | Vũ Khúc |
| Quý  | Phá Quân | Cự Môn | Thái Âm | Tham Lang |

*(Minor school variants exist for Mậu / Canh / Nhâm Khoa — e.g. some place Thiên Phủ Khoa for Nhâm.
**Always validate** against the chart's pre-placed `L.` (Lưu) stars: locate where each Hóa
lands natally and read it as that life-domain being eased / empowered / honoured / snagged
that year. A natal Hóa Kỵ + an annual Hóa Lộc on the SAME star = a long-standing knot
loosening that year, etc.)*

The natal birth-year Hóa is the deep layer; the annual Hóa is the year's overlay. Reading both
on the same star is the core of annual judgment.

### 4.2 Nguyệt hạn (month rhythm)
Each palace has a fixed month number (Th.N, 1–12). Lunar month *m* is "lived" in the palace
whose month label = *m*. Convert solar→lunar (Lunar New Year ≈ late Jan–mid Feb) to find which
palace governs a given calendar month, then read that palace + the year's Lưu stars there.

### 4.3 Đại Vận / Tiểu Hạn
Đại Vận = 10 years, direction per Âm/Dương + giới tính (Dương Nam/Âm Nữ thuận; Âm Nam/Dương Nữ
nghịch). A Vô-chính-diệu decade palace **borrows** its opposite palace's stars. Tiểu hạn moves
1 palace/year (nam thuận, nữ nghịch from the birth-branch start point). **Prefer the source
chart's authoritative ĐV/LN labels** (e.g. tuvi.vn) over hand-recomputation; use them as given.

---

## 5. Build pipeline (MD → HTML → PDF)

Renderer = **WeasyPrint** + Python `markdown` (install once: `pip install weasyprint markdown`).
Fonts: Noto Serif / DejaVu Serif fully cover Vietnamese diacritics.

1. Assemble the full Vietnamese report into a single `.md`, beginning with `[TOC]` then the
   structure in §1 (lá-số grid HTML block included near the top).
2. Write a `meta.json` for the cover/footer:
   ```json
   {
     "name": "Họ Tên",
     "lines": ["Sinh dd/mm/yyyy · giờ X", "Cục … · Âm/Dương Nam/Nữ", "Mệnh: … @ Chi"],
     "footer": "Tử Vi Đẩu Số · Họ Tên"
   }
   ```
3. Run: `python3 scripts/build_report.py <report.md> <out_basename> meta.json`
   → produces `<out_basename>.html` and `<out_basename>.pdf` (clickable TOC + bookmarks).
4. Verify visually (e.g. `pip install pypdfium2`; render cover + grid + a TOC page to PNG and
   inspect) before delivering.

`[TOC]` is replaced by a nested clickable index (`toc_depth` 2–3). Headings become PDF
bookmarks via `bookmark-level`. The cover is page 1 (no footer); `:first` page margin is 0.

---

## 6. Multi-agent depth (ultracode)

For the canonical comprehensive report, fan out the writing into **17 agents = 9 life-domain
agents (§1 Phần B) + 5 time-span agents (Phần C) + 3 synthesis agents** (front overview /
"guesses" cold-read / back strategy), run in parallel. The exact section list is in **§0.1
STEP 3**. Feed every agent the full chart (with FULL Vietnamese diacritics) +
`interpretation-guide.md` rules + the §0 output rules (Vietnamese, constructive). Each agent
returns Markdown starting at a `##` heading. Concatenate the sections in the fixed Part A–D order
(§1), then run §5.

A clean, parameterized, commented version of this workflow script lives at
**`references/workflow-template.js`** — copy it, paste the full-diacritic chart for the new profile
into its `CHART` placeholder, and run it. This is how every comprehensive reference report is
produced. The full deterministic pipeline (STEP 0–6) is in §0.1; this
section is the writing-fan-out detail within STEP 3.
