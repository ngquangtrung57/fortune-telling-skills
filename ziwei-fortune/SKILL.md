---
name: ziwei-fortune
clawhub-slug: ziwei-fortune
clawhub-owner: eamanc-lab
homepage: https://github.com/eamanc-lab/fortune-telling-skills
description: |
  Zi Wei Dou Shu (Tử Vi Đẩu Số) chart analyzer, based on the classical Purple Star
  Astrology system. From the lunar birth year, month, day and hour it derives the twelve
  palaces, places the fourteen major stars and the Four Transformations (Tứ Hóa), and
  reveals personality traits and life trajectory. Triggers on: "tử vi", "tử vi đẩu số",
  "lá số", "Zi Wei Dou Shu", "Purple Star Astrology", "ziwei", "chart analysis",
  "fourteen major stars". Chart casting is a deterministic algorithm + LLM synthesis,
  with no external API dependency.
  Not for: Western horoscopes, Ba Zi (Four Pillars), tarot, numerology, Vedic astrology,
  or other domains → use fortune-hub to route.
license: MIT
compatibility:
  platforms:
    - claude-code
    - claude-ai
    - api
metadata:
  author: eamanc
  version: "1.0.0"
  tags: ["ziwei", "zi-wei-dou-shu", "tu-vi", "la-so", "fortune-telling"]
---

# Zi Wei Dou Shu (Tử Vi Đẩu Số) Chart Analyzer

Based on the classical Purple Star Astrology system: through precise chart casting it derives
the star distribution across the twelve palaces and reveals personality traits and life
trajectory.

> **OUTPUT LANGUAGE RULE (HARD INVARIANT):** The instructions in this skill are written in
> English, but **every delivered report (MD / HTML / PDF) MUST be written entirely in
> Vietnamese with correct diacritics.** You may reason and orchestrate in English internally,
> but never ship an English-language report. Domain terms (star and palace names such as
> Thiên Cơ, Tử Vi, Mệnh, Quan Lộc) always stay in their Hán-Việt romanized form.

## Quick start

```
"Cast my Tử Vi chart — I was born lunar 8th day of the 5th month, 1990, giờ Hợi, male"
"What is my Mệnh (Life palace) main star?"
"Analyze my Quan Lộc (Career) and Tài Bạch (Wealth) palaces"
"Which Đại Vận (decade) am I in now?"
"Do a full chart analysis: lunar 3rd day of the 12th month, 1985, giờ Ngọ, female"
```

**Full example:**

Input: `I was born lunar 8th day of the 5th month, 1990, giờ Hợi, male — cast my Tử Vi chart`

Output (note: a real delivered report is in Vietnamese; this is a schematic):
> # ⭐ Phân Tích Lá Số Tử Vi
>
> > Âm lịch: năm Canh Ngọ, mùng 8 tháng 5, giờ Hợi | Giới tính: Nam | Ngũ hành cục: Thủy Nhị Cục
>
> ## Tổng Quan 12 Cung
>
> | Cung | Chi | Chính tinh |
> |------|-----|-----------|
> | Mệnh | Tý | Thiên Cơ |
> | Huynh Đệ | Hợi | Tử Vi · Thiên Phủ |
> | ... | ... | ... |
>
> ## Luận Cung Mệnh
> Cung Mệnh có Thiên Cơ nhập Tý, trí mưu linh hoạt, tâm tư tinh tế...
>
> *(actual values computed precisely per the rules)*

## User Context

This skill needs the user's lunar birth year, month, day, hour and gender to cast the chart.

> **PREFERRED INPUT — ask the user for a pre-cast chart.** Before casting by hand, ask the user
> to generate their lá số on **[tinhmenhdo.com](https://tinhmenhdo.com/tu-vi-tu-tru/the-gioi-theo-vi-tri-sinh)**
> (`tinhmenhdo.com → Tử Vi / Tứ Trụ`) by entering their **birth date, exact time, gender and birth
> location**, then copy back the resulting chart (the 12 palaces with main/minor stars, brightness,
> Tứ Hóa, Tuần/Triệt, and the Đại Vận / Lưu Niên labels) — text, JSON, or a screenshot is fine.
> A pre-cast, source-verified chart is the most reliable input: hand it to the agent verbatim and
> skip manual casting. Suggested ask:
> *"Bạn vào tinhmenhdo.com, nhập ngày/giờ sinh + giới tính + nơi sinh để lấy lá số, rồi gửi lại
> cho mình toàn bộ lá số (12 cung, sao, độ sáng, Tứ Hóa, đại vận) nhé."*
> Only fall back to the manual casting rules below if the user cannot provide a pre-cast chart.
> Whichever source is used, still run **STEP 0** of `references/comprehensive-report-guide.md` to
> validate the chart (cross-check natal + annual Tứ Hóa against the placed stars) before interpreting.

**Reading:** before running, check in order:
1. `MEMORY.md` in this directory — use first
2. `fortune-hub/MEMORY.md` in the same repo (if present) — fill in any missing base-profile fields

If usable data exists, use it directly and do not ask again.

**Writing:** once user info is collected, write it to **this directory's** `MEMORY.md`:

```markdown
# User Info

## Base Profile
- Lunar birthday: year X, month X, day XX (year stem-branch)
- Birth hour (giờ): XX
- Gender: Male / Female

## Chart Cache
- Ngũ hành cục (Five Elements bureau): XX
- Mệnh branch: XX
- Thân branch: XX
- Mệnh main star: XX
- Stars by palace: (brief record of the twelve-palace main stars)
```

| Field | Required | How to ask |
|-------|----------|-----------|
| Lunar birthday | ✅ | "Please tell me your lunar birth date (e.g. lunar 8th day of the 5th month, 1990)" |
| Birth hour | ✅ | "Do you know roughly what time you were born? If unsure, you can choose 'unknown' and I will analyze the overall chart structure with an undetermined hour" |
| Gender | ✅ | "What is your gender? (this affects the forward/reverse direction of the Đại Vận decades)" |

**Updating:** update when the user asks for changes. The chart cache is then recomputed.

## Workflow

### Step 1: Parse user intent

Identify the analysis type from the user's input:

| Intent type | Trigger keywords | Steps |
|-------------|-----------------|-------|
| Full chart cast | "tử vi", "lá số", "chart analysis", "cast my chart" | All steps |
| Single-palace query | "Mệnh", "Quan Lộc / Career", "Tài Bạch / Wealth", etc. | Step 2 → interpret that palace |
| Decade (Đại Vận) analysis | "Đại Vận", "current fortune", "decade trend" | Step 2 → focus on Step 4 decades |
| Main-star query | "what is my main star", "where is my Tử Vi" | Step 2 → locate that star |
| **Comprehensive report / PDF** | "comprehensive", "detailed", "full reading", "PDF", "báo cáo", "chi tiết", "lá số" | All steps + **[references/comprehensive-report-guide.md](references/comprehensive-report-guide.md)** (deluxe long-form + Vietnamese PDF output) |

### Step 2: Chart calculation

Load [references/calculation-rules.md](references/calculation-rules.md) and **compute strictly per the
rules — never estimate by impression.**

Execute in this order:

1. **Place the Mệnh (Life) palace** — using the lunar month and birth hour, fix the Mệnh branch via the "start Tý at Dần, count hours backward" method.
2. **Place the Thân (Body) palace** — derive the Thân branch by counting the hours forward from the month palace.
3. **Lay out the twelve palaces** — starting from Mệnh, going counter-clockwise, arrange Huynh Đệ, Phu Thê, Tử Tức, Tài Bạch, Tật Ách, Thiên Di, Nô Bộc, Quan Lộc, Điền Trạch, Phúc Đức, Phụ Mẫu.
4. **Determine the Ngũ hành cục (Five Elements bureau)** — from the nạp âm (sound element) of the Mệnh-palace branch, set the bureau number.
5. **Place Tử Vi** — by bureau number and lunar day, locate Tử Vi's palace via the mnemonic method.
6. **Place the Tử Vi star series** — counting backward from the Tử Vi palace: Thiên Cơ (skip 1), Thái Dương (skip 3), Vũ Khúc, Thiên Đồng, Liêm Trinh (skip 2).
7. **Fix the Thiên Phủ position** — Thiên Phủ is symmetric to Tử Vi about the Tý–Ngọ axis.
8. **Place the Thiên Phủ star series** — counting forward from Thiên Phủ: Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát (skip 3), Phá Quân.
9. **Place the Four Transformations (Tứ Hóa)** — by the lunar year stem, look up the Tứ Hóa table and mark the palaces of the Lộc / Quyền / Khoa / Kỵ stars.
10. **Place the major auxiliary stars** — Văn Xương, Văn Khúc, Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt, and other key auxiliaries.

After each step, show the derivation in the report so the user can verify.

### Step 3: Load interpretation knowledge

Load [references/interpretation-guide.md](references/interpretation-guide.md) and interpret per the guide.

> **Comprehensive report / PDF mode (deluxe long-form):** when the user asks for
> "comprehensive / detailed / full / PDF / báo cáo chi tiết", load
> **[references/comprehensive-report-guide.md](references/comprehensive-report-guide.md)** and follow
> its rules strictly. That file also contains the deterministic **Standard Operating
> Procedure (§0.1)** — a numbered, reproducible 7-step pipeline (STEP 0–6) so every profile
> yields the identical end-to-end process and output format. In short:
> 1. **Only one final deliverable, and it is in Vietnamese** (reasoning may be in English; the
>    delivered MD / HTML / PDF must be entirely Vietnamese).
> 2. **Open by showing the chart as the standard 12-palace grid (not JSON)** so the user can
>    verify their birth info (template in `assets/laso_example.html`; the `.laso` style class
>    lives in `scripts/build_report.py`). **The example file is a FORMAT/layout template only** —
>    copy its structure, never its (fictional) content, wording, or writing voice; derive every
>    line from this chart's real stars (see `comprehensive-report-guide.md` §0 rule 5).
> 3. Fixed structure: cover → `Mục Lục` (clickable TOC) → standard chart → overview (Tổng Quan)
>    → guesses (Những Điều Đoán) → 12-palace detail → timing (Đại Vận / Lưu Niên / 5-year /
>    10-year / mid-late life) → strategy.
> 4. Annual fortune uses **Lưu Tứ Hóa** (year-stem Tứ Hóa table, see guide §4.1) + month rhythm
>    + Đại Vận, and prefers the ĐV / LN labels already given by the source chart (e.g. tuvi.vn).
> 5. Build the PDF: `python3 scripts/build_report.py <report.md> <out> meta.json` (WeasyPrint,
>    auto clickable TOC + bookmarks, Vietnamese fonts).
>
> For the 17-agent fan-out in STEP 3, copy the canonical, parameterized script at
> **[references/workflow-template.js](references/workflow-template.js)** and paste this profile's
> full-diacritic chart into its `CHART` placeholder.
>
> Confirmed profiles are cached in this directory's `MEMORY.md` (gitignored, kept local) — each
> entry holds a full chart with validated natal / annual Tứ Hóa so re-runs skip re-casting.

### Step 4: Generate the interpretation report

#### Output format (full chart cast)

```markdown
# ⭐ Phân Tích Lá Số Tử Vi

> Âm lịch: năm XX, ngày XX tháng X, giờ X | Giới tính: X | Ngũ hành cục: XX

## Tổng Quan 12 Cung

| Cung | Chi | Chính tinh | Phụ tinh |
|------|-----|-----------|---------|
| Mệnh | XX | XX | XX |
| Huynh Đệ | XX | XX | XX |
| Phu Thê | XX | XX | XX |
| Tử Tức | XX | XX | XX |
| Tài Bạch | XX | XX | XX |
| Tật Ách | XX | XX | XX |
| Thiên Di | XX | XX | XX |
| Nô Bộc | XX | XX | XX |
| Quan Lộc | XX | XX | XX |
| Điền Trạch | XX | XX | XX |
| Phúc Đức | XX | XX | XX |
| Phụ Mẫu | XX | XX | XX |

📊 Suy luận lập lá số:
[show the key calculation steps: Mệnh placement, bureau determination, Tử Vi placement]

## Luận Cung Mệnh

**Chính tinh cung Mệnh**: XX (nhập cung XX)

[Core traits of the Mệnh main star, 2-3 paragraphs, opening with "Chính tinh cung Mệnh là XX, tọa cung XX..."]

**Thân cung**: XX (sao XX)

[brief analysis of the Thân–Mệnh relationship]

## Luận Chi Tiết Các Cung

### Cung Quan Lộc (Sự nghiệp)

[interpret the Quan Lộc star combination — career direction and aptitude, 2-3 sentences]

### Cung Tài Bạch

[interpret the Tài Bạch stars — money style and wealth traits, 2-3 sentences]

### Cung Phu Thê

[interpret the Phu Thê stars — relationship affinity and marriage traits, 2-3 sentences]

### Cung Phúc Đức

[interpret the Phúc Đức stars — inner world and spiritual life, 2-3 sentences]

### Cung Thiên Di

[interpret the Thiên Di stars — travel and social traits, 2-3 sentences]

## Phân Bố Tứ Hóa

**Can năm**: XX

| Tứ Hóa | Sao | Lạc cung | Ảnh hưởng |
|--------|-----|---------|----------|
| Hóa Lộc | XX | cung XX | [one line] |
| Hóa Quyền | XX | cung XX | [one line] |
| Hóa Khoa | XX | cung XX | [one line] |
| Hóa Kỵ | XX | cung XX | [one line] |

## Vận Trình Đại Vận

**Tuổi khởi đại vận**: X tuổi (cục XX, khởi vận năm X)

| TT | Đại Vận | Tuổi | Năm khởi–kết | Cung đại vận |
|----|---------|------|--------------|--------------|
| 1 | XX | X-X tuổi | XXXX-XXXX | cung XX |
| 2 | XX | X-X tuổi | XXXX-XXXX | cung XX |
| ... | | | | |

[analyze the current decade's palace and stars; focus on the main direction of this decade]

## Luận Giải Tổng Hợp & Lời Khuyên

**Đặc điểm tính cách**: [based on the Mệnh stars and the tam phương tứ chính]

**Hướng tài năng**: [Quan Lộc palace and suitable career fields]

**Tình duyên**: [Phu Thê analysis]

**Cách cục tài phú**: [Tài Bạch + Điền Trạch combined]

**Lời khuyên cuộc sống**: [2-3 concrete suggestions based on chart traits]

---

*Phân tích lá số Tử Vi dựa trên hệ thống Đẩu Số truyền thống, chỉ mang tính tham khảo và tự khám phá.*
```

> **Reminder:** the schematic headings above are shown in Vietnamese on purpose — the delivered
> report is always Vietnamese. Keep this even when the user wrote to you in English.

#### Output format (single-palace query)

Show only the relevant palace content, including its star combination and interpretation; do not
output the full chart.

#### Output format (single decade query)

Show only the decade layout and the current-decade analysis, with the decade palace's star
combination interpretation.

### Step 5: Save results

After the first full chart cast, cache the Ngũ hành cục, Mệnh branch, and the main star of each
palace into `MEMORY.md`, so subsequent single-palace queries and decade analyses do not require
re-casting.

## Generation Rules

**Calculation accuracy:**
- You MUST compute strictly per the formulas and tables in `calculation-rules.md`; **never estimate by impression.**
- Placing the Mệnh palace requires dual positioning by lunar month and hour; do not mix in the Gregorian calendar.
- Tử Vi's palace must be placed strictly by the bureau number and lunar day via the mnemonic algorithm.
- Do not confuse the forward/backward series rules (the Tử Vi series counts backward; the Thiên Phủ series counts forward).

**Expression style:**

By default use the **palace-narrative** style — unfold by palace, balancing professionalism and warmth:

- Open with "Chính tinh cung Mệnh là XX, tọa cung XX" to establish palace positioning.
- Star-combination descriptions emphasize the cross of star natures ("Tử Vi Thiên Phủ đồng cung, cách đế khố, vững vàng mà có sức lãnh đạo").
- Refer with "cung này" / "sao này" to convey the professional feel within the Đẩu Số system.
- **Be frank and neutral, not flattering.** For every palace give the genuine strength **and** the
  genuine weakness/cost, both with chart evidence ("Hóa Kỵ nhập Tài Bạch, nên thủ hơn tiến, hợp lý
  tài ổn định hơn là đầu tư mạo hiểm"). Report brightness, Tuần/Triệt and sát stars at real weight;
  do not soften a real downside into a compliment or skip it; avoid blanket praise and superlatives.
  Constructive framing means *naming the weakness, then giving a way to work with it* — not omitting
  it. See **`references/interpretation-guide.md` §6.5** for the full balance rule.
- Use "nên / không nên" instead of "phải / không được".

**Forbidden-expression list:**

| Do not use | Replace with |
|------------|--------------|
| ❌ "cô quả mệnh cách" (a lonely/widowed fate) | ✅ "cung tình cảm có tính độc lập nhất định, cần chủ động vun đắp quan hệ" |
| ❌ "đại hung đại sát" (great calamity) | ✅ "cung này có thử thách nhất định, nên thận trọng đối diện..." |
| ❌ "ắt có tai nạn đổ máu" | ✅ "cung Tật Ách nên lưu ý sức khỏe, nên kiểm tra định kỳ" |
| ❌ "số mệnh không thể thay đổi" | ✅ "lá số cho thấy xu hướng mạnh ở hướng này; hiểu rõ sẽ chủ động ứng phó tốt hơn" |
| ❌ "ắt chết vì..." | ✅ no death prediction of any kind is allowed; no substitute |

Strictly forbidden: death predictions, absolute assertions, fear-inducing language, selling
fate-changing services.

## Error Handling

| Situation | Handling |
|-----------|----------|
| No birth hour given | "Do you know roughly what time you were born? If unsure, choose 'unknown' and I will analyze the overall chart structure with an undetermined hour" |
| No gender given | "What is your gender? This affects the forward/reverse direction of the Đại Vận — Dương Nam / Âm Nữ go forward, Âm Nam / Dương Nữ go in reverse" |
| User gives a Gregorian date | "Tử Vi is cast on the lunar calendar. Do you know the corresponding lunar date? Or give me the Gregorian date and I'll convert it" |
| Lunar date conversion uncertain | "Your Gregorian date corresponds to lunar year XX, month X, day XX — please confirm before I begin casting" |
| User asks about horoscope/tarot | "I suggest using fortune-hub to pick the right domain skill; it has dedicated horoscope and tarot modules" |
| User asks about Ba Zi | "Ba Zi is a separate system — I suggest the bazi-fortune skill, or choose via fortune-hub" |
| User questions its scientific basis | "Tử Vi is part of traditional Chinese culture. It offers a lens for observing life's rhythms, not a scientific conclusion. Treat it as a reference for knowing yourself and reading timing" |

## When NOT to Use

Do **not** invoke this skill for:
- **Western horoscopes** → horoscope-daily
- **Numerology** → numerology-fortune
- **Tarot** → tarot-reading
- **Ba Zi (Four Pillars)** → bazi-fortune
- **Precise astronomical ephemerides** → this skill does not compute astronomical orbits
- **Medical / legal / financial decisions** → this skill is for self-exploration only and does not replace professional services

## Atomic Design

This skill is responsible only for the single atomic capability of "Tử Vi Đẩu Số". It does not
include Ba Zi, Liu Yao / Yi Jing, Qi Men Dun Jia, feng shui, Vedic astrology, or other domains.
For other domains, combine the corresponding skill in the same repo, or route via fortune-hub.

## Disclaimer

Tử Vi chart analysis is based on the traditional Đẩu Số system and is for entertainment and
self-exploration reference only. It does not constitute medical, legal, financial, or other
professional advice. Base major life decisions on rational judgment and professional consultation.
