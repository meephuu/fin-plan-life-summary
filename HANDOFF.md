# HANDOFF – 2604365 FIN PLAN LIFE

อ่านไฟล์นี้ก่อนทำงานต่อในเซสชันใหม่ (สำหรับ Claude และเจ้าของโปรเจกต์) · อัปเดตทุกครั้งที่ทำบทเสร็จ

## สถานะบท

| # | id | บท | เอกสาร | สถานะ |
|---|---|---|---|---|
| 1 | `financial-health` | Financial Health, Planning & Goals | Slide01 | ✅ |
| 2 | `everyday-economics` | Economics & Finance in Everyday Life | Slide02 | ✅ |
| 3 | `financial-system` | Financial System & Products Overview | Slide03 | ✅ |
| 4 | `income` | Income | Slide04 | ✅ |
| 5 | `tax` | Taxes | Slide05 | ✅ |
| 6 | `savings` | Savings Products | Slide06 | ✅ |
| 7 | `tvm-risk-return` | TVM & Risk–Return Basics | Slide07 | ✅ |
| 8 | `investment-planning` | Investment Products & Investment Planning | Slide08 | ✅ |
| 9 | `sec-investor-rights` | The SEC's Role & Investor Rights | Slide09 | ✅ |
| 10 | `valuation-diversification` | Asset Valuation & Portfolio Diversification | Slide10 | ✅ |
| 11 | `insurance` | Insurance Products | Slide11 | ✅ |
| 12 | `debt-basics` | What to Know About Debt | Slide12 | ✅ |
| 13 | `credit-bureau` | Credit Bureau | Slide13 | ✅ |
| 14 | `loans-1` | Types of Credit (Part 1) | Slide14 | ✅ |
| 15 | `loans-2` | Types of Credit (Part 2) | Slide15 | ✅ |
| 16 | `debt-restructuring` | Debt Restructuring | Slide16 | ✅ |
| 17 | `debt-resolution-steps` | Steps to Resolve Debt | Slide17 | ✅ |
| 18 | `debt-case-studies` | Debt Resolution Case Studies | Slide18 | ✅ |
| 19 | `consumer-rights` | Financial Consumer Rights | Slide19 | ✅ |
| 20 | `debt-law` | Debt-Related Laws | Slide20 | ✅ |
| 21 | `digital-finance-fraud` | Digital Finance & Financial Fraud | Slide21 | ✅ |
| 22 | `life-stage-planning` | Financial Planning Across Life Stages | Slide22 | ✅ |
| 23 | `financial-psychology` | Financial Psychology | Slide23 | ✅ |
| C | `cheat-sheet` | Key Points Review | ทุกบท | ✅ |
| Q | `quiz` | Practice Quiz | – | ✅ |

สัญลักษณ์: ⬜ ยังไม่ทำ · 🟨 กำลังทำ · ✅ เสร็จ

## ตั้งค่าเริ่มต้น (ทำครั้งเดียว ติ๊กเมื่อเสร็จ)

- [x] แก้ `site` ใน `src/site.config.ts` (ชื่อเว็บ, วิชา, `storagePrefix`) และ `<title>` ใน `index.html`
- [x] เลือกธีมสีใน `theme` (และ `accent` ประจำบทถ้าอยากให้แต่ละบทสีต่างกัน)
- [x] ตั้ง `site.brand` / `site.brandSub` (หรือปล่อย `''` ให้ใช้ `title`)
- [x] หน้าควิซ: ใส่โจทย์ใน `src/chapters/quiz/questions.json` หรือลบหน้า `quiz` ออกจาก `CHAPTERS`
- [x] ตั้ง `floatingPanel` (ใช้ตาราง z/t/χ² ไหม / แท็บของวิชานี้ / `null`)
- [x] ลบบทตัวอย่าง `00-getting-started`, `01-widgets` และ widget สถิติที่ไม่ใช้
- [x] กรอก TODO ใน `CLAUDE.md` (เหลือแค่ "ข้อสอบเก่าเน้น" – ยังไม่มีข้อสอบเก่า)
- [x] GitHub: Settings → Pages → Source: GitHub Actions (เปิดผ่าน `gh api` แล้ว)

## บันทึกงานล่าสุด

**2026-12-01 · ขึ้น GitHub + Pages** – repo https://github.com/meephuu/fin-plan-life-summary (public) · เว็บ https://meephuu.github.io/fin-plan-life-summary/ · push `main` แล้ว Actions build + deploy อัตโนมัติ (รอบแรกผ่าน) · `gh` ในเครื่องล็อกอินเป็น meephuu ใช้ push ตรงได้เลย ไม่ต้องทำ bundle

**2026-12-01 · Quiz เสร็จ = ทุกหน้าในเว็บครบ** – 68 ข้อ 5 ชุดตามภาค (12/10/16/18/12) แต่งจากสรุปในเว็บ ไม่ใช่ข้อสอบเก่า · เฉลยกระจาย a12 b18 c21 d17
- เพิ่มฟิลด์ `explain` (HTML, ไม่บังคับ) ใน `Quiz.tsx` แสดงกล่องสีทองใต้ตัวเลือกหลังตอบ/ดูเฉลย
- แก้โจทย์: แก้ `questions.json` ตรงได้เลย (แต่ละข้อ `parts` = `["<p>…</p>"]`, `answer` = index เริ่ม 0) · ถ้าเจ้าของส่งข้อสอบเก่ามา เพิ่มเป็นชุดใหม่ + `<QuizSet id="…" />` ใน `quiz/content.mdx`

**2026-12-01 · หน้า Key Points Review เสร็จ** – 5 หมวดตามภาค บทละ 3–6 บรรทัด + ตารางตัวเลขต้องจำ + กล่อง "จุดที่ข้อสอบชอบหลอก" (ถ้าแก้เนื้อหาบทไหน อย่าลืมแก้ที่หน้านี้ด้วย)

**2026-12-01 · บท 21–23 เสร็จ = เนื้อหาครบ 23 บท** (ฉบับย่อ ไม่มีรูป) – บท 21 PDPA + ภัยการเงิน + เบอร์ 1441/1200 · บท 22 ตัวอย่างซื้อรถ (Debt Safety Ratio 24.22% เกิน 20%) และซื้อ vs เช่าบ้าน 5 ปี (181,570 vs 302,500) ตรวจเลขแล้ว · บท 23 อคติ 5 ตัว + EAST

**2026-12-01 · บท 18–20 เสร็จ (ฉบับย่อ ไม่มีรูป)** – บท 18 กรณีนายเก่งกาจ (ตรวจเลขทุกขั้น −15,649 → −7,649 → −649 → +962) · บท 19 เบอร์ร้องเรียน 1213/1207/1186/1166 + กฎทวงหนี้ · บท 20 ดอกเบี้ยเกิน 15% = ดอกเบี้ยโมฆะทั้งหมด, ไม่ระบุอัตรา = 3%, จำนอง vs จำนำ

**2026-12-01 · บท 13–17 เสร็จ (ฉบับย่อ ไม่มีรูป)** – เจ้าของขอทำแค่ 13–17 ก่อน (เคยสั่ง 13–20 แล้วเปลี่ยนใจ) · อ่าน Slide18–20 ไว้แล้วแต่ยังไม่เขียน
- แก้ CSS ตารางทั้งเว็บ: `.prose` มี `overflow-wrap: anywhere` ทำให้คอลัมน์แคบตัดคำทีละตัวอักษร → ใส่ `overflow-wrap: break-word` ที่ `th, td` (แก้ปัญหาเดิมในทุกบท) · สูตรเศษส่วนยาวในตารางทำให้ตารางกว้างเกินจอมือถือ → เขียนสูตรเป็นข้อความ (A ÷ B) แทน

**2026-12-01 · บท 10–12 เสร็จ (ฉบับย่อ ไม่มีรูป)** – ตารางพอร์ตตาม Suitability (Slide10 หน้า 8), ตารางประกันรถ 1/2/3/4/2+/3+ และ Risk Matrix (Slide11 หน้า 10, 28) อ่านจากภาพแล้วถอดเป็นตาราง · บท 12 เพดานดอกเบี้ย บัตรเครดิต 16 / จำนำทะเบียน 24 / ส่วนบุคคล 25 / นาโน 33 / พิโก 28–36
- ตารางหลายคอลัมน์บนมือถือ: ใช้ตัวเลขสั้น (≤20%) และหัวคอลัมน์สั้น · ตัวหนาในเซลล์แคบทำให้ขึ้นบรรทัดใหม่ (ไฮไลต์มี padding)

**2026-12-01 · บท 7–9 เสร็จ (ฉบับย่อ)** – เจ้าของบอกรูปที่ไม่สำคัญไม่ต้องใส่ → บท 7–9 ไม่มีรูป (ตาราง/แผนภาพถอดเป็นข้อความได้หมด)
- บท 7: สูตร TVM 4 แบบ + ตัวอย่างในสไลด์ (ข้อที่ต้องใช้เครื่องคิดเลขใส่แค่คำตอบ) · บท 8: SMART ในสไลด์นี้ใช้ A=Achievable R=Relevant (ต่างจากบท 1) ใส่ Warn ไว้แล้ว

**2026-12-01 · ใส่รูปบท 1–3** – `ch01-planning-cycle`, `ch01-pyramid`, `ch02-gdp-flow`, `ch02-monetary-policy`, `ch02-transmission`, `ch03-fund-flow`, `ch03-regulators` (ครอปจากสไลด์ 150dpi, กว้าง ≤1000px)

**2026-12-01 · บท 4–6 เสร็จ (ฉบับย่อ + รูป/ตัวอย่าง)** – เจ้าของขอให้ใส่รูปจากสไลด์/ตัวอย่างเมื่อช่วยได้ และให้จดทุกอย่างที่คุยไว้ใน `CLAUDE.md` (ทำแล้ว)
- รูปใหม่: `ch04-environment.jpg` (Gitman Exhibit 1.10), `ch06-compounding.jpg` (ตารางพลังดอกเบี้ยทบต้น)
- บท 5 มีตัวอย่างคำนวณภาษี 2 ข้อ (เงินได้สุทธิ 400,000 → 17,500 · เงินเดือน 30,000 → 2,050) ตรวจเลขแล้ว · บท 6 สคฝ. อ่านจาก infographic หน้า 21
- แก้บั๊ก `Figure`: ใส่ `width` แล้วรูปล้นจอมือถือ → ใช้ `maxWidth: min(100%, Npx)`
- ตาราง 3 คอลัมน์ข้อความยาวบนมือถืออ่านยาก → ใช้ list หรือรวมเหลือ 2 คอลัมน์

**2026-12-01 · บท 2–3 เสร็จ (ฉบับย่อ)** + เมนูบทพับเก็บได้ (`ChapterMenu`, จำใน localStorage `finplanlife:menu-folded`) + หัวข้อ `##` สีประจำบท + ตัวหนาเป็นไฮไลต์ (`prose.css`, 30% accent)
- ตารางที่คอลัมน์แรกเป็นป้ายสั้นภาษาไทย (เช่น ใช้เมื่อ/การคลัง) ตัดคำเพี้ยนบนมือถือ → ใช้ `<Compare>` แทน
- บท 3: ตัวอย่างธนาคาร/Non-bank ในสไลด์เป็นโลโก้ ไม่มีข้อความ (คปภ. ยืนยันจากรูปโครงสร้างการกำกับหน้า 6 แล้ว)

**2026-12-01 · บท 1 เสร็จ (ฉบับย่อ)** – เจ้าของขอเนื้อหา**แบบคร่าวๆ พอเข้าใจ** (วิชา S/U ต้องการแค่เกิน 50%) → บท 1 ไม่มี widget/รูป เน้นตารางอัตราส่วน + ค่าที่แนะนำ, Compare งบดุล vs งบรายรับรายจ่าย, SMART, ทดสอบ 5 ข้อ · บทต่อไปใช้สไตล์เดียวกัน
- Slide PDF ชื่อไทย: `pdftotext` ต้องก๊อปไฟล์ไปชื่อ ASCII ก่อน และใช้ `-enc UTF-8`

**2026-11-30 · ตั้งค่า template** – สร้างโครงเว็บ 23 บทตามสไลด์ + หน้า Key Points / Quiz ทุกบทมี `content.mdx` เป็นกล่อง "ยังไม่มีเนื้อหา" รอใส่สรุป
- ฟอนต์ Google Sans (เนื้อหา) + Fraunces (หัวเรื่อง), ธีม ledger (ดู CLAUDE.md หัวข้อ "ดีไซน์ของวิชานี้")
- `questions.json` ว่าง (`[]`) หน้า quiz ยังไม่มี `<QuizSet>` · `floatingPanel = null`
- ยังไม่ได้ทำ: git init / สร้าง repo บน GitHub, กรอก GitHub URL ใน CLAUDE.md
