# Zi Wei Dou Shu Chart Calculation Rules

This document is the authoritative reference for chart casting in the ziwei-fortune skill. All
calculations **must follow this document strictly** — never estimate by impression.

---

## Table of Contents

- [1. The Twelve Palaces: Names and Meanings](#1-the-twelve-palaces-names-and-meanings)
- [2. Placing the Mệnh (Life) Palace](#2-placing-the-mệnh-life-palace)
- [3. Placing the Thân (Body) Palace](#3-placing-the-thân-body-palace)
- [4. Twelve-Palace Layout Rule](#4-twelve-palace-layout-rule)
- [5. Determining the Ngũ Hành Cục (Five Elements Bureau)](#5-determining-the-ngũ-hành-cục-five-elements-bureau)
- [6. Placing the Tử Vi Star](#6-placing-the-tử-vi-star)
- [7. Tử Vi Star Series Layout (counts backward)](#7-tử-vi-star-series-layout-counts-backward)
- [8. Thiên Phủ Star Series Layout (counts forward)](#8-thiên-phủ-star-series-layout-counts-forward)
- [9. Four Transformations Table (year stem → Tứ Hóa)](#9-four-transformations-table-year-stem--tứ-hóa)
- [10. Major Auxiliary Star Placement Rules](#10-major-auxiliary-star-placement-rules)
- [11. Đại Vận (Decade) Layout](#11-đại-vận-decade-layout)
- [12. Quick Reference: Fourteen Major Stars](#12-quick-reference-fourteen-major-stars)

---

## 1. The Twelve Palaces: Names and Meanings

### Order and main meanings of the twelve palaces

| Palace (Cung) | Also called | Main meaning |
|---------------|-------------|--------------|
| Mệnh | — | Innate structure, personality, outward bearing, life theme |
| Huynh Đệ | — | Siblings, friendship affinity, partnership situations |
| Phu Thê | — | Love and marriage, the partner's traits, timing of affinity |
| Tử Tức | — | Children's affinity and traits, subordinate relationships, creativity |
| Tài Bạch | — | Money attitudes, wealth structure, money-management style |
| Tật Ách | — | Health condition, body parts prone to illness, stress resilience |
| Thiên Di | — | Travel fortune, development away from home, socializing |
| Nô Bộc | Giao Hữu (friends palace) | Subordinates / staff, social circle, interpersonal relations |
| Quan Lộc | Sự Nghiệp (career palace) | Career development, professional direction, social standing |
| Điền Trạch | — | Real estate, home environment, savings and preservation |
| Phúc Đức | — | Spiritual life, inner world, enjoyment of fortune |
| Phụ Mẫu | — | Relationship with parents, elder benefactors, documents and contracts |

### Tam phương tứ chính (the "three sides and four corners")

Each palace forms a "tam phương tứ chính" with its **opposite palace** (6 positions away) and its
**trine palaces** (4 positions away), which is the core of structural judgment:

- Mệnh tam phương tứ chính: Mệnh (the palace itself) + opposite (Thiên Di) + Tài Bạch + Quan Lộc
- All other palaces follow the same pattern: 4 and 8 positions away form the trine, the opposite position is the clash position

---

## 2. Placing the Mệnh (Life) Palace

### Mệnh placement method (start Tý at the Dần palace, count hours backward)

**Rule:** start the first lunar month at the Dần palace (index 2) and count forward to the birth
month; then from that month's palace, count the hours backward; the landing point is the Mệnh
branch.

**Formula:**

```
Mệnh branch index = (2 + month - 1 - hour index + 12) % 12
```

Where:
- month: lunar month, 1st month = 1, 2nd month = 2, …, 12th month = 12
- hour index: Tý = 0, Sửu = 1, Dần = 2, Mão = 3, Thìn = 4, Tỵ = 5, Ngọ = 6, Mùi = 7, Thân = 8, Dậu = 9, Tuất = 10, Hợi = 11
- branch index: Tý = 0, Sửu = 1, Dần = 2, Mão = 3, Thìn = 4, Tỵ = 5, Ngọ = 6, Mùi = 7, Thân = 8, Dậu = 9, Tuất = 10, Hợi = 11

**Example:** lunar 8th day of the 5th month, born in giờ Hợi

```
Mệnh index = (2 + 5 - 1 - 11 + 12) % 12 = 7 % 12 = 7 → Mùi
Mệnh = Mùi palace
```

---

## 3. Placing the Thân (Body) Palace

### Thân placement method

**Rule:** start the first lunar month at the Dần palace, count forward to the birth month; then
from that month's palace, count the hours **forward**.

**Formula:**

```
Thân branch index = (2 + month - 1 + hour index) % 12
```

**Example:** 5th lunar month, giờ Hợi

```
Thân index = (2 + 5 - 1 + 11) % 12 = 17 % 12 = 5 → Tỵ
Thân = Tỵ palace
```

> The Thân palace represents "the center of gravity of acquired effort"; read it together with
> the Mệnh palace to find the main axis of life.

---

## 4. Twelve-Palace Layout Rule

Once the Mệnh palace is fixed, starting from Mệnh, arrange the twelve palaces in **counter-clockwise**
order:

| Order | Palace name | Layout direction |
|-------|-------------|-----------------|
| 1 | Mệnh | starting point |
| 2 | Huynh Đệ | next palace counter-clockwise (branch in reverse order, i.e. -1) |
| 3 | Phu Thê | reverse again |
| 4 | Tử Tức | reverse again |
| 5 | Tài Bạch | reverse again |
| 6 | Tật Ách | reverse again |
| 7 | Thiên Di | reverse again |
| 8 | Nô Bộc | reverse again |
| 9 | Quan Lộc | reverse again |
| 10 | Điền Trạch | reverse again |
| 11 | Phúc Đức | reverse again |
| 12 | Phụ Mẫu | reverse again (back to the palace next to Mệnh) |

**Branch reverse order:** Hợi → Tuất → Dậu → Thân → Mùi → Ngọ → Tỵ → Thìn → Mão → Dần → Sửu → Tý → Hợi (cyclic)

**Example:** Mệnh at Mùi (index 7), then:
- Huynh Đệ: Ngọ (6)
- Phu Thê: Tỵ (5)
- Tử Tức: Thìn (4)
- Tài Bạch: Mão (3)
- Tật Ách: Dần (2)
- Thiên Di: Sửu (1)
- Nô Bộc: Tý (0)
- Quan Lộc: Hợi (11)
- Điền Trạch: Tuất (10)
- Phúc Đức: Dậu (9)
- Phụ Mẫu: Thân (8)

---

## 5. Determining the Ngũ Hành Cục (Five Elements Bureau)

The Mệnh-palace branch combines with its heavenly stem (start the Dần palace at Giáp; derive the
Dần-month stem from the year stem), then take the nạp âm (sound element) to set the bureau number.

### Determining the Mệnh-palace stem (the "five-tiger escape" month-start method)

From the **lunar year stem**, determine the stem of the Dần month (1st month), then carry forward
to the month of the Mệnh palace:

| Year stem | Dần month (1st month) stem |
|-----------|----------------------------|
| Giáp, Kỷ | Bính |
| Ất, Canh | Mậu |
| Bính, Tân | Canh |
| Đinh, Nhâm | Nhâm |
| Mậu, Quý | Giáp |

From the Dần month, for each +1 month, advance the stem by 1 position (Giáp → Ất → Bính → … → Quý → Giáp, cyclic).

**Example:** year Canh Ngọ (year stem Canh), Mệnh in the 5th month

- Dần-month stem: Mậu (for Ất/Canh years, Mậu is the head)
- Mão month: Kỷ; Thìn month: Canh; Tỵ month: Tân; **Ngọ month: Nhâm**
- Mệnh-palace stem: Nhâm

Combined with the Mệnh-palace branch Mùi (index 7), the Mệnh stem-branch = Nhâm Mùi

### Nạp âm element and bureau number correspondence

Look up the nạp âm element from the Mệnh stem-branch, then map to the bureau number:

| Nạp âm element | Bureau |
|----------------|--------|
| Water (Thủy) | Thủy Nhị Cục (Water-2) |
| Wood (Mộc) | Mộc Tam Cục (Wood-3) |
| Metal (Kim) | Kim Tứ Cục (Metal-4) |
| Earth (Thổ) | Thổ Ngũ Cục (Earth-5) |
| Fire (Hỏa) | Hỏa Lục Cục (Fire-6) |

**Sixty Jiazi nạp âm quick reference (key combinations):**

| Stem-branch | Nạp âm element | Stem-branch | Nạp âm element |
|-------------|----------------|-------------|----------------|
| Giáp Tý, Ất Sửu | Sea-Metal (Hải Trung Kim) | Giáp Ngọ, Ất Mùi | Sand-Metal (Sa Trung Kim) |
| Bính Dần, Đinh Mão | Furnace-Fire (Lô Trung Hỏa) | Bính Thân, Đinh Dậu | Mountain-Foot Fire (Sơn Hạ Hỏa) |
| Mậu Thìn, Kỷ Tỵ | Great-Forest Wood (Đại Lâm Mộc) | Mậu Tuất, Kỷ Hợi | Plain Wood (Bình Địa Mộc) |
| Canh Ngọ, Tân Mùi | Roadside-Earth (Lộ Bàng Thổ) | Canh Tý, Tân Sửu | Wall-Earth (Bích Thượng Thổ) |
| Nhâm Thân, Quý Dậu | Sword-Edge Metal (Kiếm Phong Kim) | Nhâm Dần, Quý Mão | Gold-Foil Metal (Kim Bạc Kim) |
| Giáp Tuất, Ất Hợi | Mountain-Head Fire (Sơn Đầu Hỏa) | Giáp Thìn, Ất Tỵ | Lamp-Cover Fire (Phú Đăng Hỏa) |
| Bính Tý, Đinh Sửu | Ravine-Water (Giản Hạ Thủy) | Bính Ngọ, Đinh Mùi | Sky-River Water (Thiên Hà Thủy) |
| Mậu Dần, Kỷ Mão | City-Wall Earth (Thành Đầu Thổ) | Mậu Thân, Kỷ Dậu | Post-Road Earth (Đại Dịch Thổ) |
| Canh Thìn, Tân Tỵ | White-Wax Metal (Bạch Lạp Kim) | Canh Tuất, Tân Hợi | Hairpin Metal (Thoa Xuyến Kim) |
| Nhâm Ngọ, Quý Mùi | Willow Wood (Dương Liễu Mộc) | Nhâm Tý, Quý Sửu | Mulberry Wood (Tang Đố Mộc) |
| Giáp Thân, Ất Dậu | Spring-Water (Tuyền Trung Thủy) | Giáp Dần, Ất Mão | Great-Stream Water (Đại Khê Thủy) |
| Bính Tuất, Đinh Hợi | Rooftop Earth (Ốc Thượng Thổ) | Bính Thìn, Đinh Tỵ | Sand-Earth (Sa Trung Thổ) |
| Mậu Tý, Kỷ Sửu | Thunderbolt Fire (Tích Lịch Hỏa) | Mậu Ngọ, Kỷ Mùi | Heavenly Fire (Thiên Thượng Hỏa) |
| Canh Dần, Tân Mão | Pine-Cypress Wood (Tùng Bách Mộc) | Canh Thân, Tân Dậu | Pomegranate Wood (Thạch Lựu Mộc) |
| Nhâm Thìn, Quý Tỵ | Long-Flowing Water (Trường Lưu Thủy) | Nhâm Tuất, Quý Hợi | Great-Sea Water (Đại Hải Thủy) |

**Example continued:** Mệnh Nhâm Mùi → nạp âm "Willow Wood (Dương Liễu Mộc)" → Mộc Tam Cục (Wood-3)

---

## 6. Placing the Tử Vi Star

### Tử Vi placement mnemonic method

**Steps:**

1. Take the bureau number N (Thủy Nhị Cục = 2, Mộc Tam Cục = 3, Kim Tứ Cục = 4, Thổ Ngũ Cục = 5, Hỏa Lục Cục = 6)
2. Take the lunar birth day D
3. Compute D ÷ N to get quotient Q and remainder R
4. Use the remainder R to decide the starting point and walk direction:

| Remainder R | Starting point | Walk |
|-------------|----------------|------|
| 0 | the palace at quotient Q (direct landing) | land directly, do not walk |
| odd (1, 3, 5…) | start at the Dần palace (index 2), walk forward Q steps | forward Q steps |
| even (2, 4…, nonzero) | start at the Dần palace (index 2), walk backward Q steps | backward Q steps |

> "Forward" means the branch forward order (Tý → Sửu → Dần direction); "backward" means the branch reverse order.

**Condensed mnemonic (folk form):**

- Remainder zero: the quotient is the position, counted from Dần going forward (bureau divides evenly)
- Remainder odd: place Q positions before Dần (count forward Q cells)
- Remainder even: place Q positions after Dần (count backward Q cells)

> Different versions of the mnemonic vary slightly; this skill uses the logical version above, and
> shows each derivation step for the user to verify.

**Example:** Mộc Tam Cục (N = 3), lunar 8th day (D = 8)

```
8 ÷ 3 = quotient 2, remainder 2 (even)
From the Dần palace (index 2), walk backward 2 steps: Dần → Sửu → Tý
Tử Vi lands at the Tý palace (index 0)
```

---

## 7. Tử Vi Star Series Layout (counts backward)

**The Tử Vi star series has 6 stars.** Starting from the Tử Vi palace, arrange them
**counter-clockwise (branch reverse order)** as follows:

| Star | Interval from the Tử Vi palace | Note |
|------|--------------------------------|------|
| Tử Vi | 0 (the palace itself) | starting point |
| Thiên Cơ | back 1 palace (adjacent) | Tử Vi walk back 1 cell |
| (empty) | back 2 palaces | no Tử Vi-series star here |
| Thái Dương | back 3 palaces | Tử Vi walk back 3 cells |
| Vũ Khúc | back 4 palaces | Tử Vi walk back 4 cells |
| Thiên Đồng | back 5 palaces | Tử Vi walk back 5 cells |
| (empty, empty) | back 6, 7 palaces | these two palaces have no Tử Vi-series star |
| Liêm Trinh | back 8 palaces | Tử Vi walk back 8 cells |

**Memory rule:** Tử–Cơ (1 cell) → skip 1 cell → Thái Dương (3 cells) → Vũ Khúc → Thiên Đồng → skip 2 cells → Liêm Trinh

---

## 8. Thiên Phủ Star Series Layout (counts forward)

### Symmetric position of Thiên Phủ and Tử Vi

Thiên Phủ and Tử Vi are **symmetric about the Tý–Ngọ axis** (Tý palace = 0, Ngọ palace = 6):

**Symmetry formula:**
```
Thiên Phủ branch index = (12 - Tử Vi branch index) % 12
```

**Symmetry quick reference:**

| Tử Vi palace | Thiên Phủ palace |
|--------------|------------------|
| Tý (0) | Tý (0) — same palace |
| Sửu (1) | Hợi (11) |
| Dần (2) | Tuất (10) |
| Mão (3) | Dậu (9) |
| Thìn (4) | Thân (8) |
| Tỵ (5) | Mùi (7) |
| Ngọ (6) | Ngọ (6) — same palace |
| Mùi (7) | Tỵ (5) |
| Thân (8) | Thìn (4) |
| Dậu (9) | Mão (3) |
| Tuất (10) | Dần (2) |
| Hợi (11) | Sửu (1) |

### Thiên Phủ star series (8 stars, counting forward from Thiên Phủ)

| Star | Interval from the Thiên Phủ palace | Note |
|------|------------------------------------|------|
| Thiên Phủ | 0 (the palace itself) | starting point |
| Thái Âm | forward 1 palace | Thiên Phủ walk forward 1 cell |
| Tham Lang | forward 2 palaces | Thiên Phủ walk forward 2 cells |
| Cự Môn | forward 3 palaces | Thiên Phủ walk forward 3 cells |
| Thiên Tướng | forward 4 palaces | Thiên Phủ walk forward 4 cells |
| Thiên Lương | forward 5 palaces | Thiên Phủ walk forward 5 cells |
| Thất Sát | forward 6 palaces | Thiên Phủ walk forward 6 cells |
| (empty, empty, empty) | forward 7, 8, 9 palaces | these three palaces have no Thiên Phủ-series star |
| Phá Quân | forward 10 palaces | Thiên Phủ walk forward 10 cells |

**Memory rule:** Phủ–Âm–Lang–Cự–Tướng–Lương–Sát (6 consecutive cells) → skip 3 cells → Phá Quân

---

## 9. Four Transformations Table (year stem → Tứ Hóa)

| Year stem | Hóa Lộc | Hóa Quyền | Hóa Khoa | Hóa Kỵ |
|-----------|---------|-----------|----------|--------|
| Giáp | Liêm Trinh | Phá Quân | Vũ Khúc | Thái Dương |
| Ất | Thiên Cơ | Thiên Lương | Tử Vi | Thái Âm |
| Bính | Thiên Đồng | Thiên Cơ | Văn Xương | Liêm Trinh |
| Đinh | Thái Âm | Thiên Đồng | Thiên Cơ | Cự Môn |
| Mậu | Tham Lang | Thái Âm | Hữu Bật | Thiên Cơ |
| Kỷ | Vũ Khúc | Tham Lang | Thiên Lương | Văn Khúc |
| Canh | Thái Dương | Vũ Khúc | Thái Âm | Thiên Đồng |
| Tân | Cự Môn | Thái Dương | Văn Khúc | Văn Xương |
| Nhâm | Thiên Lương | Tử Vi | Tả Phụ | Vũ Khúc |
| Quý | Phá Quân | Cự Môn | Thái Âm | Tham Lang |

**Brief meaning of the Four Transformations:**
- **Hóa Lộc:** gain, wealth, smooth progress — the palace of that star receives positive reinforcement
- **Hóa Quyền:** dominance, control, competition — the affairs of that star's palace gain leadership
- **Hóa Khoa:** reputation, talent, exams — that star's palace has scholarly fame and grace
- **Hóa Kỵ:** obstruction, trouble, fixation — that star's palace needs special attention

---

## 10. Major Auxiliary Star Placement Rules

### Văn Xương, Văn Khúc (positioned by birth hour)

| Birth hour (giờ) | Văn Xương palace (count backward) | Văn Khúc palace (count forward) |
|------------------|-----------------------------------|---------------------------------|
| giờ Tý | Tuất | Thìn |
| giờ Sửu | Dậu | Tỵ |
| giờ Dần | Thân | Ngọ |
| giờ Mão | Mùi | Mùi |
| giờ Thìn | Ngọ | Thân |
| giờ Tỵ | Tỵ | Dậu |
| giờ Ngọ | Thìn | Tuất |
| giờ Mùi | Mão | Hợi |
| giờ Thân | Dần | Tý |
| giờ Dậu | Sửu | Sửu |
| giờ Tuất | Tý | Dần |
| giờ Hợi | Hợi | Mão |

### Tả Phù, Hữu Bật (positioned by lunar month)

| Lunar month | Tả Phù palace | Hữu Bật palace |
|-------------|---------------|----------------|
| 1st month | Thìn | Tuất |
| 2nd month | Tỵ | Dậu |
| 3rd month | Ngọ | Thân |
| 4th month | Mùi | Mùi |
| 5th month | Thân | Ngọ |
| 6th month | Dậu | Tỵ |
| 7th month | Tuất | Thìn |
| 8th month | Hợi | Mão |
| 9th month | Tý | Dần |
| 10th month | Sửu | Sửu |
| 11th month | Dần | Tý |
| 12th month | Mão | Hợi |

### Thiên Khôi, Thiên Việt (positioned by year stem)

| Year stem | Thiên Khôi palace | Thiên Việt palace |
|-----------|-------------------|-------------------|
| Giáp, Mậu, Canh | Sửu | Mùi |
| Ất, Kỷ | Tý | Thân |
| Bính, Đinh | Hợi | Dậu |
| Nhâm, Quý | Mão | Tỵ |
| Tân | Ngọ | Dần |

---

## 11. Đại Vận (Decade) Layout

### Starting age of the Đại Vận (by bureau number)

| Bureau | Number | Đại Vận starting age |
|--------|--------|----------------------|
| Thủy Nhị Cục | 2 | starts at age 2 |
| Mộc Tam Cục | 3 | starts at age 3 |
| Kim Tứ Cục | 4 | starts at age 4 |
| Thổ Ngũ Cục | 5 | starts at age 5 |
| Hỏa Lục Cục | 6 | starts at age 6 |

Each Đại Vận governs 10 years, with 12 steps in total (covering 120 years).

### Forward / reverse rule

| Gender | Yin/Yang year (lunar year stem) | Đại Vận direction |
|--------|----------------------------------|-------------------|
| Male | Yang stem (Giáp, Bính, Mậu, Canh, Nhâm) | forward (branch order increasing) |
| Male | Yin stem (Ất, Đinh, Kỷ, Tân, Quý) | reverse (branch reverse order decreasing) |
| Female | Yang stem | reverse |
| Female | Yin stem | forward |

**Forward:** from the Mệnh branch, each step moves one branch in order (Tý → Sửu → Dần → …)

**Reverse:** from the Mệnh branch, each step moves one branch in reverse (Tý → Hợi → Tuất → …)

### Đại Vận example

Mệnh at Mùi (index 7), Mộc Tam Cục (starts at age 3), Yang-stem male (forward):

| Đại Vận step | Palace branch | Age range | Palace name |
|--------------|---------------|-----------|-------------|
| 1 | Mùi | 3-12 | Mệnh |
| 2 | Thân | 13-22 | Phụ Mẫu |
| 3 | Dậu | 23-32 | Phúc Đức |
| 4 | Tuất | 33-42 | Điền Trạch |
| 5 | Hợi | 43-52 | Quan Lộc |
| … | … | … | … |

---

## 12. Quick Reference: Fourteen Major Stars

| Major star | Alias | Element | Yin/Yang | Basic traits |
|------------|-------|---------|----------|--------------|
| Tử Vi | Emperor star | Earth | Yin | Leadership presence, noble and steady, strong command |
| Thiên Cơ | Wisdom star | Wood | Yin | Quick-witted and agile, adaptable and strategic, deep spiritual affinity |
| Thái Dương | Career lord | Fire | Yang | Bright and warm, altruistic and giving, strong benefactor luck |
| Vũ Khúc | Wealth star | Metal | Yin | Resolute and decisive, skilled with money, strong execution |
| Thiên Đồng | Fortune star | Water | Yang | Gentle and enjoying, easygoing, deep blessings |
| Liêm Trinh | Prison star | Fire | Yin | Strongly two-sided, abundant romance, political skill |
| Thiên Phủ | Treasury | Earth | Yang | Steady and preserving, rich treasury, orderly and prudent |
| Thái Âm | Property lord | Water | Yin | Delicate and gentle, rich in feeling, values family |
| Tham Lang | Romance star | Wood-Water | Yang | Multi-talented, strong desires, socially active |
| Cự Môn | Hidden star | Water | Yin | Outstanding eloquence, much thinking and doubt, prone to verbal disputes |
| Thiên Tướng | Seal star | Water | Yang | Supports benefactors, never lacks food and clothing, good at coordinating |
| Thiên Lương | Shade star | Earth | Yang | Aloof and independent, affinity for religion/medicine, good with elders |
| Thất Sát | General star | Metal-Fire | Yin | Decisive and brave, independent and aloof, dramatic change |
| Phá Quân | Drain star | Water | Yin | Reform and pioneering, breaking old to build new, advancing through expenditure |
