/**
 * Tử Vi Đẩu Số — Comprehensive Report Workflow TEMPLATE (ultracode)
 * ================================================================
 *
 * This is the canonical, parameterized multi-agent workflow used in STEP 3 of the
 * Standard Operating Procedure (see references/comprehensive-report-guide.md §0.1).
 * It fans the writing out to 17 agents = 9 life-domain agents + 5 time-span agents
 * + 3 synthesis agents (front overview / cold-read guesses / back strategy), then
 * returns their Markdown sections to be assembled in the fixed Part A–D order.
 *
 * HOW TO USE
 * ----------
 * 1. Copy this file to a per-profile script, e.g. `tuvi-<name>-wf.js`.
 * 2. Paste the FULL-diacritic chart for THIS profile into the `CHART` placeholder
 *    below (the block marked `>>> PASTE FULL-DIACRITIC CHART FOR THIS PROFILE <<<`).
 *    CRITICAL: write all 12 branches with full Vietnamese diacritics — never bare
 *    ASCII. `Ty` is ambiguous between Tỵ (Snake) and Tý (Rat), two DIFFERENT palaces;
 *    agents will misplace Mệnh if you strip the diacritics. Same care for Ngọ, Dậu,
 *    Sửu, Dần, etc. Keep the "LƯU Ý DẤU TIẾNG VIỆT" warning line in the chart text.
 * 3. Update each domain/span/synthesis `task` string to cite THIS chart's actual stars
 *    and palaces (the structure stays identical; only the chart-specific facts change).
 * 4. Run the workflow. It returns { domains, spans, front, guess, back }.
 * 5. Assemble per §0.1 STEP 4 (slice each section from its first `##`, verify branch
 *    diacritics, concatenate in fixed order), then build the PDF per §0.1 STEP 5.
 *
 * INVARIANTS (do not change)
 * --------------------------
 * - Every delivered section is written ENTIRELY in Vietnamese with correct diacritics.
 * - BALANCED & FRANK tone, not flattering: state genuine strengths AND genuine weaknesses/costs
 *   for each palace, with chart evidence, in neutral language. The ethical floor still holds
 *   (no death predictions, no absolutes, no fear language) — but that is not a reason to only
 *   praise. See interpretation-guide.md §6.5.
 * - This template is a FORMAT only. Write every sentence afresh from THIS chart; never reuse the
 *   descriptions, adjectives, or voice of the example/prior reports. Charts sharing a cách cục must
 *   still read differently — contrast the individual against the generic archetype.
 * - Each agent's output starts directly at a Markdown `## ...` heading (no preamble).
 * - The CHART + RULES are fed to every agent so each section is internally consistent.
 */

export const meta = {
  name: 'tuvi-<name>',
  description: 'Comprehensive Vietnamese Tử Vi report (9 domains + 5 spans + 3 synthesis)',
  phases: [
    { title: 'Domains', detail: 'one agent per life-domain' },
    { title: 'Spans', detail: 'one agent per time-horizon' },
    { title: 'Synthesis', detail: 'front overview, guesses, back strategy' },
  ],
}

// ----------------------------------------------------------------------------
// CHART — the full, full-diacritic chart for THIS profile.
// Replace the placeholder below with the real chart. Keep the structure/labels:
// THÔNG TIN GỐC, the Tỵ/Tý diacritics warning, the 12 CUNG list (chi → cung ·
// chính tinh [độ sáng] · phụ tinh · nhãn ĐV/LN · tuổi khởi đại vận), TỨ HÓA GỐC,
// LƯU TỨ HÓA <viewing year>, NGUYỆT HẠN, and the QUY TẮC VIẾT block.
// ----------------------------------------------------------------------------
const CHART = `
>>> PASTE FULL-DIACRITIC CHART FOR THIS PROFILE <<<

(Template of the expected content — fill in with this profile's real data:)

LÁ SỐ TỬ VI ĐẨU SỐ — <HỌ TÊN> (nguồn <source>, đã kiểm chứng nội-nhất-quán <match %>).

THÔNG TIN GỐC:
- Dương lịch: <dd/mm/yyyy, hh:mm> (giờ <Chi> / <Can Chi>). Âm lịch: <ngày tháng năm> can-chi.
- Giới tính: <ÂM/DƯƠNG NAM/NỮ> => đại vận <THUẬN/NGHỊCH> HÀNH.
- Bản mệnh (nạp âm): <...>. Ngũ hành cục: <... CỤC>. Quan hệ Mệnh–Cục: <sinh/khắc + ý nghĩa>.
- Cân mệnh: <...>. Mệnh chủ: <...>. Thân chủ: <...>. Lai-nhân cung: <...>.
- Tuần & Triệt án ngữ ranh giới <Chi–Chi> (<vị trí cung> => ý nghĩa).

LƯU Ý DẤU TIẾNG VIỆT (RẤT QUAN TRỌNG): "Tý" (Chuột/Rat) và "Tỵ" (Rắn/Snake) là HAI cung KHÁC
nhau. ĐỪNG nhầm. Cùng cẩn thận với Ngọ, Dậu, Sửu, Dần... LUÔN viết đủ dấu. Ở lá số này MỆNH ở
<Chi đúng> — KHÔNG phải <Chi dễ nhầm>.

MỆNH (& THÂN) tại <Chi>: chính tinh <...> [độ sáng]; phụ tinh <...>.
=> CÁCH CỤC CỐT LÕI: <mô tả tam phương tứ chính + đối cung + cách cục>.

12 CUNG (chi → cung · chính tinh [độ sáng] · phụ tinh chính · nhãn ĐV/LN · tuổi khởi đại vận):
1) <Chi> — <CUNG>: <chính tinh> [độ sáng]; <phụ tinh>. <Tràng sinh>. ĐV khởi <n>. <ĐV.x>. <LN.x năm>.
... (đủ 12 cung; đánh dấu rõ cung ĐẠI VẬN HIỆN TẠI) ...

TỨ HÓA GỐC (can năm <Can> → <mnemonic Hán-Việt, vd "Cơ-Lương-Tử-Âm">):
- Hóa LỘC → <sao> → <CUNG/Chi> — <ý nghĩa>.
- Hóa QUYỀN → <sao> → <CUNG/Chi> — <ý nghĩa>.
- Hóa KHOA → <sao> → <CUNG/Chi> — <ý nghĩa>.
- Hóa KỴ → <sao> → <CUNG/Chi> — <ý nghĩa>.

LƯU TỨ HÓA <viewing year> (<Can Chi>, <tuổi>; can <Can> → <mnemonic>):
- L.LỘC → <sao> → <CUNG/Chi> => <ý nghĩa năm>.
- L.QUYỀN → <sao> → <CUNG/Chi> => <ý nghĩa năm>.
- L.KHOA → <sao> → <CUNG/Chi> => <ý nghĩa năm>.
- L.KỴ → <sao> → <CUNG/Chi> => <ý nghĩa năm>.
Tổng quan <năm>: <một đoạn>.

NGUYỆT HẠN (số tháng mỗi cung, để suy nhịp tháng âm): <Chi=số, ... đủ 12>.

QUY TẮC VIẾT (BẮT BUỘC):
- Viết HOÀN TOÀN TIẾNG VIỆT, đủ dấu, văn phong trang trọng, mạch lạc, chính xác về thuật ngữ Hán-Việt.
- GIỌNG THẲNG THẮN, TRUNG LẬP — KHÔNG nịnh, KHÔNG chỉ khen. Mỗi cung/cách cục phải nêu CẢ điểm mạnh
  THẬT lẫn điểm yếu / cái giá THẬT, đều dựa trên bằng chứng sao, nói rõ ràng và cân bằng. Đánh giá đúng
  trọng số: sao hãm là hãm, sao bình là bình, Tuần/Triệt và sát tinh nêu đúng mức; tránh hình dung cường
  điệu ("xuất chúng", "hiếm có", "bậc nhất") trừ khi cấu trúc thực sự xứng. Cung nào bình thường thì nói
  bình thường. Một bản luận tốt cân bằng ưu/nhược, KHÔNG phải 90% lời khen.
- Vẫn giữ sàn đạo đức: KHÔNG tiên đoán chết chóc, KHÔNG tuyệt đối hóa, KHÔNG gây sợ hãi; mỗi điểm yếu nêu
  kèm MỘT hướng đối diện/hóa giải khả thi. Nhưng "nêu thẳng điểm yếu rồi cho cách xử lý" mới là yêu cầu —
  KHÔNG được lược bỏ điểm yếu hay biến nó thành lời khen trá hình. Dùng "có xu hướng / thường / dường như".
- KHÔNG sao chép câu chữ, hình dung hay giọng văn của ví dụ mẫu / báo cáo trước. Viết mới hoàn toàn theo
  ĐÚNG lá số này; làm nổi bật nét RIÊNG của đương số (sao nào đi kèm, độ sáng, vị trí cung, Tứ Hóa rơi đâu,
  Tuần/Triệt, quan hệ cục–mệnh) thay vì lặp lại văn mẫu chung của cách cục.
- Bắt đầu phần của bạn NGAY bằng tiêu đề Markdown "## ..." — KHÔNG viết câu dẫn ("Tôi sẽ viết",
  "Dưới đây là").
- Trích sao làm bằng chứng một cách tự nhiên cho CẢ nhận định tốt lẫn nhận định kém (vd: "Thất Sát thủ
  Mệnh cho khí phách khai phá, nhưng đi cùng Linh Tinh + Thiên Hình nên dễ nóng vội, cương quá hóa cứng...").
`

// RULES — appended to every agent prompt. Keep as-is across profiles.
const RULES = `Tuân thủ tuyệt đối QUY TẮC VIẾT ở cuối phần LÁ SỐ — đặc biệt giọng THẲNG THẮN, TRUNG LẬP, cân bằng ưu/nhược (không nịnh, không chỉ khen), và viết MỚI theo đúng lá số này (không lặp văn mẫu cách cục). Độ dài: phân tích sâu, nhiều đoạn, có thể dùng bảng/gạch đầu dòng khi hợp lý. Chỉ trả về Markdown nội dung phần được giao.`

// SECTION_SCHEMA — the structured-output contract each agent must satisfy.
const SECTION_SCHEMA = {
  type: 'object',
  properties: {
    key: { type: 'string' },
    md: { type: 'string', description: 'Nội dung Markdown tiếng Việt, bắt đầu bằng tiêu đề ## ...' },
  },
  required: ['key', 'md'],
  additionalProperties: false,
}

// ----------------------------------------------------------------------------
// 9 LIFE-DOMAIN AGENTS (Phần B). Update each `task` to cite THIS chart's stars.
// ----------------------------------------------------------------------------
const DOMAINS = [
  { key: 'core',    title: '## Cung Mệnh & Tam Phương Tứ Chính', task: 'Luận CUNG MỆNH (chính tinh, độ sáng, Mệnh-Thân quan hệ) và tam phương tứ chính (đối cung Thiên Di; tam hợp Tài Bạch & Quan Lộc; nhận diện cách cục). Phân tích tính cách cốt lõi, ý chí, điểm mạnh/điểm cần tiết chế, ảnh hưởng của Tuần-Triệt, quan hệ bản mệnh nạp âm với ngũ hành cục. Nêu bản chất con người và cách phát huy.' },
  { key: 'career',  title: '## Sự Nghiệp (Quan Lộc)', task: 'Luận CUNG QUAN LỘC (chính/phụ tinh, Hóa nếu có, Lưu Hóa năm nay nếu có). Tính chất sự nghiệp theo cách cục, ngành nghề phù hợp, mô thức thăng tiến, vai trò Thân cư (nếu Thân ở Quan), lời khuyên hướng nghiệp.' },
  { key: 'wealth',  title: '## Tài Lộc (Tài Bạch & Điền Trạch)', task: 'Luận CUNG TÀI BẠCH và ĐIỀN TRẠCH (chính/phụ tinh, Triệt/Tuần nếu có). Cách kiếm tiền, quản lý tài sản, nhà đất, thời điểm phát tài, lời khuyên tài chính.' },
  { key: 'love',    title: '## Tình Duyên & Hôn Nhân (Phu Thê)', task: 'Luận CUNG PHU THÊ (chính/phụ tinh, Hóa, Đào Hoa/Hồng Loan, Tuần/Triệt). Mẫu người bạn đời, chất lượng hôn nhân, thời điểm kết hôn (sớm/muộn), lời khuyên tình cảm.' },
  { key: 'health',  title: '## Sức Khỏe (Tật Ách)', task: 'Luận CUNG TẬT ÁCH (chính/phụ tinh, Hóa Kỵ nếu có). Thể chất, các vùng cần chú ý theo sao, ảnh hưởng năm nay nếu liên quan, lời khuyên dưỡng sinh cụ thể, tích cực.' },
  { key: 'fortune', title: '## Phúc Đức (Nội Tâm & Hưởng Thụ)', task: 'Luận CUNG PHÚC ĐỨC (chính/phụ tinh, Hóa, Lưu Hóa năm nay nếu có). Đời sống nội tâm, giá trị sống, cách tìm an lạc, quản trị cảm xúc & stress, thiên hướng tinh thần/tâm linh, lời khuyên cân bằng.' },
  { key: 'family',  title: '## Gia Đạo (Phụ Mẫu · Huynh Đệ · Tử Tức)', task: 'Luận PHỤ MẪU, HUYNH ĐỆ (chú ý nếu là cung đại vận hiện tại), TỬ TỨC. Quan hệ cha mẹ, anh em/bạn bè thân, con cái & "đứa con tinh thần/dự án". Lời khuyên vun đắp.' },
  { key: 'social',  title: '## Di Chuyển & Giao Tế (Thiên Di & Nô Bộc)', task: 'Luận THIÊN DI (đối cung Mệnh) và NÔ BỘC (Lưu Hóa năm nay nếu có). Lợi thế xuất ngoại/xa quê, quý nhân, mạng lưới quan hệ, người nên gần/nên dè chừng (Không-Kiếp nếu có). Lời khuyên giao tế.' },
  { key: 'sihua',   title: '## Tứ Hóa & Cách Cục Tổng Thể', task: 'Tổng hợp TỨ HÓA GỐC (Lộc/Quyền/Khoa/Kỵ rơi vào cung nào, ý nghĩa toàn cục) + cách cục + Tuần-Triệt; định vị "nghiệp" và "phúc" của lá số, dòng chảy năng lượng cả đời. Cho cái nhìn xâu chuỗi.' },
]

// ----------------------------------------------------------------------------
// 5 TIME-SPAN AGENTS (Phần C). Update each `task` to this chart's decades/years.
// ----------------------------------------------------------------------------
const SPANS = [
  { key: 't_decade', title: '## Đại Vận Hiện Tại', task: 'Luận chi tiết ĐẠI VẬN HIỆN TẠI (cung, tuổi, chính/phụ tinh, Hóa gốc rơi vào đại vận). Đọc tam phương tứ chính của đại vận, các điểm mốc trong thập niên, việc học/sự nghiệp khởi đầu, lời khuyên cho giai đoạn còn lại.' },
  { key: 't_year',   title: '## Lưu Niên (năm nay) & Nhịp Tháng', task: 'Luận năm xem (viewing year): LN.MỆNH ở cung nào, điểm sáng và mặt cần giữ theo Lưu Tứ Hóa năm đó; song hóa (Hóa gốc + Lưu Hóa cùng sao) nếu có. Cho nhịp một số tháng âm quan trọng dựa bảng Nguyệt Hạn. Tổng kết cơ hội/cảnh báo & lời khuyên hành động.' },
  { key: 't_5yr',    title: '## Triển Vọng 5 Năm', task: 'Luận 5 năm tới. Dùng Lưu Tứ Hóa từng năm (suy can năm theo chữ số cuối năm dương lịch). Liên hệ vị trí các sao trên lá số để chỉ ra năm nào học/sự nghiệp/tài/tình nổi bật. Chú ý các lần chuyển đại vận (bước ngoặt). Lộ trình & lời khuyên.' },
  { key: 't_10yr',   title: '## Triển Vọng 10 Năm', task: 'Luận 10 năm, trọng tâm đại vận tới (cung, chính tinh, Hóa). So sánh với thập niên đang sống. Các cột mốc, lời khuyên dài hạn.' },
  { key: 't_far',    title: '## Vận Trình Trung – Hậu Vận (35–64+)', task: 'Luận đường dài: các đại vận trung-hậu vận (cung, chính tinh, Hóa, Tuần/Triệt). Tổng kết quỹ đạo cuộc đời (sớm bôn ba / trung hưng / hậu vận...), lời khuyên trường kỳ.' },
]

// ----------------------------------------------------------------------------
// Orchestration: 3 phases. `agent`, `parallel`, `phase` are provided by the runner.
// ----------------------------------------------------------------------------
phase('Domains')
const domainResults = await parallel(DOMAINS.map(d => () =>
  agent(`${CHART}\n\nNHIỆM VỤ: Viết phần "${d.title}".\n${d.task}\n\n${RULES}\nTrả về key="${d.key}".`,
    { label: `domain:${d.key}`, phase: 'Domains', schema: SECTION_SCHEMA })
))

phase('Spans')
const spanResults = await parallel(SPANS.map(s => () =>
  agent(`${CHART}\n\nNHIỆM VỤ: Viết phần "${s.title}".\n${s.task}\n\n${RULES}\nTrả về key="${s.key}".`,
    { label: `span:${s.key}`, phase: 'Spans', schema: SECTION_SCHEMA })
))

// ----------------------------------------------------------------------------
// 3 SYNTHESIS AGENTS: front overview, cold-read guesses, back strategy.
// ----------------------------------------------------------------------------
phase('Synthesis')
const [front, guess, back] = await parallel([
  () => agent(`${CHART}\n\nNHIỆM VỤ: Viết phần "## Tổng Quan (Tóm Tắt)". Đây là bản tóm tắt điều hành đặt đầu báo cáo. Gồm: một đoạn chân dung tổng thể "<họ tên> là ai" (cách cục, Mệnh-Thân, Tuần-Triệt); một BẢNG "Nhìn Nhanh" (Mệnh chủ, cách cục, ngũ hành, đại vận hiện tại, điểm sáng năm nay...); danh sách 5 ĐIỂM MẠNH NỔI BẬT và 5 ĐIỀU NÊN LƯU Ý/RÈN GIŨA. ${RULES}\nTrả về key="front".`,
    { label: 'synth:front', phase: 'Synthesis', schema: SECTION_SCHEMA }),
  () => agent(`${CHART}\n\nNHIỆM VỤ: Viết phần "## Những Điều Đoán Về Bạn". Phần "cold-read" tạo niềm tin, đặt gần đầu báo cáo, gồm quan sát CỤ THỂ, DỄ NHẬN RA về con người để người đọc thấy "đúng là mình". Bám sát bằng chứng sao (nói nhẹ tên sao). Bao quát: (1) Tính cách ẩn vs vẻ ngoài (Mệnh + Không/Kiếp/Tuần/Triệt); (2) Mẹ/gia đình (Phụ Mẫu: Thái Âm=mẹ, Thái Dương=cha + Hóa Kỵ gốc nếu có); (3) Bạn bè/quý nhân (Nô Bộc); (4) Tình duyên (Phu Thê + Đào Hoa/Hồng Loan + Tuần/Triệt); (5) Đường xa/lập nghiệp xa quê (Thiên Di: Thất Sát/Mã). Giọng cân bằng, dùng "có xu hướng/thường/dường như", kết bằng lời mời xác nhận "điều nào đúng/chưa đúng". ${RULES}\nTrả về key="guess".`,
    { label: 'synth:guess', phase: 'Synthesis', schema: SECTION_SCHEMA }),
  () => agent(`${CHART}\n\nNHIỆM VỤ: Viết phần cuối "## Chiến Lược & Lời Khuyên" gồm các mục con (###): "### Lộ Trình & Thời Điểm" (xâu chuỗi các mốc đại vận/năm nên làm gì), "### Phương Hướng Thuận Lợi" (ngành nghề, hướng địa lý xuất ngoại/xa quê, loại quý nhân, cách dùng cách cục & Tứ Hóa), và "### Lời Kết & Miễn Trừ" (đoạn kết ấm áp + câu miễn trừ rằng đây là lăng kính tham khảo để tự chiêm nghiệm, không phải định mệnh tất định). ${RULES}\nTrả về key="back".`,
    { label: 'synth:back', phase: 'Synthesis', schema: SECTION_SCHEMA }),
])

// Result: assemble per §0.1 STEP 4 (slice each `md` from its first `##`, verify
// branch diacritics, concatenate in fixed Part A–D order), then build PDF (STEP 5).
return {
  domains: domainResults.filter(Boolean),
  spans: spanResults.filter(Boolean),
  front: front?.md || '',
  guess: guess?.md || '',
  back: back?.md || '',
}
