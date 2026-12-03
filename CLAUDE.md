# CLAUDE.md – เว็บสรุป 2604365 FIN PLAN LIFE

เว็บสรุปเนื้อหาสำหรับสอบ ไฟนอล วิชา **2604365 FIN PLAN LIFE** ของ Meephu (Phu, วิศวะคอมฯ จุฬาฯ)
สร้างจาก template `exam-summary-template` · คุยกับเจ้าของเป็น**ภาษาไทย**เสมอ · สถานะงานล่าสุดอยู่ใน `HANDOFF.md` (อ่านคู่กัน)

- โฟลเดอร์ในเครื่อง: `D:\Work-Uni\year3\FIN-PLAN-LIFE\summary-web` (เอกสารต้นฉบับอยู่โฟลเดอร์แม่ `..\`)
- GitHub: https://github.com/meephuu/fin-plan-life-summary · เว็บ: https://meephuu.github.io/fin-plan-life-summary/
- Deploy: GitHub Actions (`.github/workflows/deploy.yml`) build แล้วขึ้น GitHub Pages ทุกครั้งที่ push `main`

## เอกสารต้นฉบับ

เนื้อหาทุกบท**ต้องอิงจากเอกสารจริง** ห้ามแต่งตัวอย่างหรือตัวเลขในสไลด์ขึ้นเอง ตัวอย่างที่แต่งเพิ่มต้องคำนวณตรวจก่อนใส่

- ในเครื่อง: `D:\Work-Uni\year3\FIN-PLAN-LIFE\slide\` (23 ไฟล์) + `Excel-Homework2026(-Answers).xlsx` (อ่านผ่าน device tools; PDF ที่มีกราฟ/ตารางให้ stage มาเปิดดูเป็นภาพ)
- claude.ai Project: `TODO` (ถ้ามี อ่านด้วย `project_read` / `project_search`)

| ไฟล์ | เนื้อหา | ใช้ทำบท |
|---|---|---|
| `Slide01 - สำรวจสุขภาพทางการเงิน การวางแผนการเงิน การตั้งเป้าหมายทางการเงิน.pdf` | | บท 1 (`01-financial-health`) |
| `Slide02 - เศรษฐศาสตร์และการเงินในชีวิตประจำวัน.pdf` | | บท 2 (`02-everyday-economics`) |
| `Slide03 - Financial System and Products Overview.pdf` | | บท 3 (`03-financial-system`) |
| `Slide04 - รายได้.pdf` | | บท 4 (`04-income`) |
| `Slide05 - ภาษี.pdf` | | บท 5 (`05-tax`) |
| `Slide06 - ผลิตภัณฑ์การออม.pdf` | | บท 6 (`06-savings`) |
| `Slide07 - TVM and Risk Return Basics.pdf` | | บท 7 (`07-tvm-risk-return`) |
| `Slide08 - Investment Products and Investment Planning.pdf` | | บท 8 (`08-investment-planning`) |
| `Slide09 - บทบาท กลต. และสิทธิของผู้ลงทุน.pdf` | | บท 9 (`09-sec-investor-rights`) |
| `Slide10 - Asset Valuation and Portfolio Diversification.pdf` | | บท 10 (`10-valuation-diversification`) |
| `Slide11 - ผลิตภัณฑ์ประกันภัย.pdf` | | บท 11 (`11-insurance`) |
| `Slide12 - สิ่งที่ควรรู้เกี่ยวกับหนี้.pdf` | | บท 12 (`12-debt-basics`) |
| `Slide13 - เครดิตบูโร.pdf` | | บท 13 (`13-credit-bureau`) |
| `Slide14 - สินเชื่อประเภทต่าง ๆ (1).pdf` | | บท 14 (`14-loans-1`) |
| `Slide15 - สินเชื่อประเภทต่าง ๆ (2).pdf` | | บท 15 (`15-loans-2`) |
| `Slide16 - การปรับโครงสร้างหนี้.pdf` | | บท 16 (`16-debt-restructuring`) |
| `Slide17 - ขั้นตอนแก้หนี้.pdf` | | บท 17 (`17-debt-resolution-steps`) |
| `Slide18 - ตัวอย่างแก้หนี้.pdf` | | บท 18 (`18-debt-case-studies`) |
| `Slide19 - สิทธิผู้ใช้บริการทางการเงิน.pdf` | | บท 19 (`19-consumer-rights`) |
| `Slide20 - กฎหมายที่เกี่ยวข้องกับหนี้.pdf` | | บท 20 (`20-debt-law`) |
| `Slide21 - การเงินดิจิทัลและภัยการเงิน.pdf` | | บท 21 (`21-digital-finance-fraud`) |
| `Slide22 - การวางแผนการเงินในแต่ละช่วงชีวิต.pdf` | | บท 22 (`22-life-stage-planning`) |
| `Slide23 - จิตวิทยาการเงิน.pdf` | | บท 23 (`23-financial-psychology`) |

**ขอบเขตสอบ:** สไลด์ 1–23 (ทำครบทุกบทแล้ว)
**กติกาสอบ:** ปรนัย 4 ตัวเลือก 60 ข้อ 1.5 ชม. · **ห้ามเครื่องคิดเลขทุกประเภท · ห้ามนำโน้ตเข้า** (ไฟล์ `..\FIN-PLAN-LIFE-Exam-Rules.png`) → หน้า `cheat-sheet` เป็นหน้าทบทวน ไม่ใช่โน้ตเข้าห้องสอบ, ตัวอย่างคำนวณควรเป็นเลขที่คิดในหัวได้
**เป้าหมายเจ้าของ:** วิชาเกรด **S/U** ต้องได้แค่**เกิน 50%** (30+ จาก 60 ข้อ) ก็ผ่าน → ไม่ต้องการคะแนนสูง ขี้เกียจอ่านเยอะ จำไม่หมด ขอแค่พอเข้าใจ
**ข้อสอบเก่าเน้น:** TODO
**แบบฝึกหัดท้ายบท (myCourseVille คอร์ส 70743, ต้องล็อกอิน):** 12 Chapter 76 ข้อ อยู่หน้า `exercises` · เฉลย Ch.1–11 = คำตอบที่เจ้าของส่งได้คะแนนเต็ม (ระบบตรวจแล้ว) · Ch.12 ยังไม่ส่ง เฉลยจากสไลด์บท 23 · Chapter ในคอร์ส ≠ เลขบทในเว็บ (map ไว้ใน `topic` ของแต่ละชุด)

## สไตล์เนื้อหา (ใช้เหมือนกันทุกบท – เปิดบทที่เขียนเสร็จแล้วดูเป็นแบบก่อนเขียนบทใหม่)

> **สิ่งที่เจ้าของขอในแชท (2026-12-01) – ข้อนี้มาก่อนกฎข้างล่าง**
> - **ทำแบบย่อ คร่าวๆ พอเข้าใจ** ใช้บท 1–3 เป็นแบบ: เปิดด้วย `<Tip title="บทนี้จำแค่ N อย่างพอ">`, เน้นตาราง/นิยาม/ตัวเลขเกณฑ์ที่ออกสอบง่าย, ไม่ต้องใส่ทุกตัวอย่างในสไลด์, ปิดด้วย `## ทดสอบตัวเอง` 5 ข้อมีเฉลย + `<Tip title="บทต่อไป">`
> - **ใส่รูปจากสไลด์ (`<Figure>`) หรือยกตัวอย่าง (`<Example>`) เมื่อช่วยให้เข้าใจเร็วขึ้นจริง** เช่น แผนภาพ ตารางอัตรา ตัวอย่างคำนวณสั้นๆ (เลขคิดในหัวได้) · **รูปที่ไม่สำคัญมากไม่ต้องใส่** (ตารางสถิติ, รูปประกอบสวยๆ, infographic ที่ถอดเป็นข้อความได้) · ไม่ต้องทำ widget
> - บนมือถือ (375px): ตาราง 3+ คอลัมน์ข้อความยาวอ่านยาก → ใช้ `<Compare>`, bullet list, หรือรวมเหลือ 2 คอลัมน์ · ในตารางอย่าใช้สูตรเศษส่วน `\dfrac` (กว้างเกินจอ) ให้เขียน A ÷ B · (ปัญหาตัดคำทีละตัวอักษรแก้ที่ CSS แล้ว)
> - UI ที่ขอแล้ว: เมนูบทพับเก็บได้ (เหลือแค่บทปัจจุบัน + สารบัญ "ในบทนี้"), หัวข้อ `##` ทั้งบรรทัดเป็นสีประจำบท, ตัวหนา/`<mark>` เป็นไฮไลต์สีประจำบท (พื้น 30%)

- ภาษาไทย อ่านง่าย คนไม่เคยเรียนก็เข้าใจ อธิบายสัญชาตญาณก่อนสูตร ศัพท์เทคนิคใส่อังกฤษในวงเล็บ
- ชื่อบท (`title` ใน `src/site.config.ts`) เป็น**ภาษาอังกฤษ** · `subtitle` = ชื่อสั้นในเมนู
- `##` = ส่วนใหญ่ (มีเลขและสารบัญอัตโนมัติ ห้ามใส่เลขเอง) · `###` = หัวข้อย่อย
- กล่อง: `<Def>` นิยาม · `<Example>` ตัวอย่าง (วิธีทำซ่อนใน `<Solution>`) · `<Warn>` จุดที่คนพลาด · `<Tip>` ทิปสอบ · `<Compare>/<CompareItem>` เทียบสองฝั่ง
- ใส่ตัวอย่างจากเอกสารครบพร้อมเฉลย และโยงข้อสอบเก่าเมื่อเกี่ยวข้อง
- รูปจากสไลด์: `<Figure src="…" caption="…" />` (ไฟล์ใน `src/assets/slides/`)
- ~~widget 2–3 ตัวต่อบท~~ (วิชานี้ไม่ทำ widget)
- ปิดบทด้วย `## ทดสอบตัวเอง` (5 ข้อมีเฉลย, `<Tip title="บทต่อไป">`)
- อ่าน PDF ชื่อไทย: ก๊อปไปชื่อ ASCII ใน scratchpad ก่อน แล้ว `pdftotext -enc UTF-8` · ครอปรูป: `pdftoppm -r 110 -f N -l N -jpeg`
- รายละเอียด component ทั้งหมด: `docs/components.md` · ฟีเจอร์ทั้งหมดของ template: `FEATURES.md`

## โค้ด

React 19 + Vite 8 + TypeScript + MDX (`remark-math` + `rehype-katex` render สูตรตอน build) + `vite-plugin-singlefile`
→ `dist/index.html` ไฟล์เดียว รวมฟอนต์ Google Sans (เนื้อหา) + Fraunces (ชื่อเว็บ/เลขบท/ชื่อบท) และ KaTeX เปิดได้ offline

```
src/site.config.ts                  ⚙️ ชื่อเว็บ, ธีมสี, รายชื่อบท (CHAPTERS), แผงตารางลอย
src/chapters/<folder>/content.mdx   เนื้อหาแต่ละบท
src/components/content/             Callout(Def/Example/Warn/Tip), Solution, Compare, Figure, mdxComponents.ts ← ลงทะเบียน component ให้ MDX ที่นี่
src/components/interactive/         Widget/Controls/ButtonRow/Readout/PlotCanvas, Slider, ExampleWidget (แบบสำหรับ widget ใหม่ · ลบ widget สถิติแล้ว)
src/components/panel/               FloatingPanel + PanelParts, statTables (z/t/χ²), exampleTab (วิชานี้ตั้ง floatingPanel = null ไว้ก่อน)
src/components/quiz/                Quiz (createBank → หน้า Quiz: src/chapters/quiz/questions.json · หน้าแบบฝึกหัดท้ายบท: src/chapters/exercises/questions.json · รูปใน src/assets/quiz/) · ทั้งสองหน้ามีปุ่ม "เฉลยทุกข้อ"/"เฉลยทั้งชุด"
src/components/layout/              AppShell, PageSearch, ChapterMenu, TableOfContents, ChapterHeader, ReadingPosition, ReadingProgress
src/lib/                            math, plot (drawFrame/drawMarker/cssVar/withAlpha), hooks (useCanvas, hash routing), random, readingPosition
src/styles/themes.ts                preset สี + สร้าง CSS ธีม (สีทั้งหมดเป็น hex)
```

- เพิ่มบท: สร้าง `src/chapters/NN-xxx/content.mdx` แล้วใส่ `Content: lazy(() => import('./chapters/NN-xxx/content.mdx'))` ใน `CHAPTERS`
- หน้าเสริม (cheat sheet ฯลฯ): `group: 'extra'`, `no: 'C'`
- widget ใหม่: ก๊อป `ExampleWidget.tsx` (useCanvas + drawFrame + `<Widget>`) แล้วลงทะเบียนใน `mdxComponents.ts` · สีในกราฟใช้ `cssVar('--…')` เสมอ
- routing เป็น hash (`#/chapter-id`) เพื่อให้เปิดไฟล์จากดิสก์ได้

### ข้อควรระวัง MDX
- `<` และ `{ }` นอกสูตรต้อง escape (`\<`) หรือใส่ในสูตร `$…$`
- เนื้อหาใน component เว้นบรรทัดว่างก่อน/หลัง ห้ามย่อหน้าด้วย space
- `title="…"` เป็น string ธรรมดา ห้ามมีสูตร
- ตาราง GFM: ห้ามมี `|` ในสูตร (ใช้ `\mid`, `\lvert…\rvert`) · `%` ในสูตรต้องเป็น `\%`
- `katex` ต้องเป็น 0.16.x ให้ตรงกับ rehype-katex ไม่งั้นตัวห้อย/ตัวยกเพี้ยน

## คำสั่ง

```bash
npm run dev        # dev server
npm run build      # สร้าง dist/index.html
npm run typecheck
```
scripts เรียก `node node_modules/vite/bin/vite.js` ตรงๆ เพื่อให้ใช้ได้แม้ node_modules ติดตั้งจาก Linux VM ด้วย `npm install --no-bin-links --os=win32` (ไม่มี `.bin`) อย่าเปลี่ยนเป็น `vite`

## Workflow ของ Claude

1. **แก้ไฟล์ในเครื่องเจ้าของ** ผ่าน device tools (ขอสิทธิ์โฟลเดอร์ และ**สิทธิ์ลบ**ไว้ก่อน เพราะ git ต้องลบ lock file ของตัวเอง)
2. ถ้ายังไม่มี `node_modules`: ใน VM รัน `npm install --no-bin-links --os=win32` (ให้ใช้ได้ทั้ง VM และ Windows)
3. Build ใน VM: ถ้า unlink `dist/index.html` ไม่ได้ ใช้ `npm run build -- --outDir /tmp/out --emptyOutDir` แล้ว `cp` ทับ
4. **ตรวจก่อนส่ง:** stage `dist/index.html` มาเปิดด้วย Playwright (1280px + มือถือ 390px) → `.katex-error` = 0, `scrollWidth` มือถือ = 390, ดูภาพ widget, ตรวจตัวเลขเทียบเอกสาร
5. **Git: commit ในเครื่องก่อน แล้วค่อย push** (เจ้าของไม่อยากต้อง pull)
   - commit ใน VM: `git -c user.name="Phu" -c user.email="phu.anuntaworasakul@gmail.com" commit …` + บรรทัด Co-Authored-By
   - commit เฉพาะไฟล์ที่ตัวเองแก้ ไฟล์ที่เจ้าของแก้ค้างไว้ (เช่น `HANDOFF.md`) อย่า commit ให้
   - `git bundle create .git/x.bundle origin/main..main` → stage → ใน container `add_repo` (access: push) แล้ว `git fetch <bundle> main:refs/bundle/main` + `git push origin refs/bundle/main:refs/heads/main`
   - ลบ bundle, `git fetch origin` ใน VM ให้ `main...origin/main` ตรงกัน, เช็ก `gh run list -R <owner/repo> -L 1`
6. สรุปให้เจ้าของสั้นๆ เป็นภาษาไทย

## ดีไซน์ของวิชานี้
- ธีม "ledger": พื้นครีม (base warm), accent เขียวเงิน `#13694f`/`#5fcfa2`, `<Example>` ย้ายเป็นสีน้ำเงิน, `<Tip>` สีทอง, `<Warn>` แดงอิฐ
- บทแบ่งเป็น 5 ภาค (`part` ใน `CHAPTERS`) แต่ละภาคมีสีประจำ: พื้นฐานการเงิน เขียว · รายได้ ภาษี และการออม ทอง · การลงทุนและประกันภัย น้ำเงิน · หนี้และสินเชื่อ แดงปะการัง · การเงินในชีวิตจริง ม่วง
- `part` เป็นฟิลด์ที่เพิ่มจาก template: เมนูแสดงหัวภาคเหนือบทแรกของแต่ละภาค และหัวบทแสดงป้ายภาคข้าง "Chapter N"

## สิ่งที่เจ้าของเคยตัดสินใจ (จากเว็บ CEM II)
- ไม่เอาไอคอนข้างชื่อเว็บในแถบเมนู (ไอคอนใช้แค่ favicon)
- dark mode พื้นหลังดำ
- ไอเดียที่พักไว้: ไฮไลท์ข้อความด้วยคลิกขวา (localStorage; sync ข้ามเครื่องต้องมี backend)
