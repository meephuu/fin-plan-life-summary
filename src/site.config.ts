/**
 * ⚙️  SITE CONFIG – the one file to edit when starting a new subject.
 *
 *  1. `site`          name of the site / course shown in the sidebar and browser tab
 *  2. `theme`         colours (preset or your own) + light/dark mode
 *  3. `CHAPTERS`      the menu: chapters (0, 1, 2, …) and extra pages (C = cheat sheet, …)
 *  4. `floatingPanel` optional button at the bottom right that opens reference tables
 *
 * Chapter content lives in src/chapters/<folder>/content.mdx. See README.md for the full guide.
 */
import { lazy } from 'react'
import type { Chapter } from './chapters/registry'
import type { FloatingPanelConfig } from './components/panel/FloatingPanel'
import type { ThemeConfig } from './styles/themes'

/* ───────────────────────── 1. site ───────────────────────── */

export const site = {
  /** big name at the top of the sidebar; also used in the browser tab */
  title: 'สรุป FIN PLAN LIFE',
  /** optional: one short word shown big instead of `title` (e.g. 'NETWORK'); '' = show title */
  brand: 'Fin Plan Life' as string,
  /** optional: small uppercase line above the brand (e.g. 'Summary · Final'); '' = none */
  brandSub: 'Summary · Final' as string,
  /** small line under the title */
  course: '2604365 FIN PLAN LIFE · ไฟนอล',
  /** footer text after the source of each chapter */
  footer: '2604365 FIN PLAN LIFE',
  /** heading of the chapter list in the menu */
  lessonsHeading: 'บทเรียน',
  /** heading of the second menu group (pages with group: 'extra') */
  extrasHeading: 'ทบทวนก่อนสอบ',
  /** prefix for browser storage keys (reading position, last chapter, …).
   *  Use a different one per subject, so two sites on the same domain don't mix. */
  storagePrefix: 'finplanlife',
}

/* ───────────────────────── 2. theme ───────────────────────── */
/*
 * accent : 'indigo' | 'blue' | 'teal' | 'emerald' | 'rose' | 'orange' | 'violet' | 'pink' | 'slate'
 *          or your own pair: { light: '#0b7a75', dark: '#6ad6cf' }
 * base   : 'warm' (cream paper) | 'cool' (blue-grey) | 'neutral' (plain grey)
 * mode   : 'auto' (follow the reader's OS) | 'light' | 'dark'
 * overrides: change any single colour, e.g. { light: { '--warn': '#d00000' }, dark: { '--bg': '#000000' } }
 * Colour names: --bg --surface --surface-2 --text --muted --border --accent --accent-soft
 *               --def(-soft) --ex(-soft) --warn(-soft) --tip(-soft)   (all hex)
 *
 * FIN PLAN LIFE look: "ledger" – cream paper, deep money-green accent, gold tips.
 * The accent is green, so <Example> is moved to blue to stay different from <Def>.
 */
export const theme: ThemeConfig = {
  accent: { light: '#13694f', dark: '#5fcfa2' },
  base: 'warm',
  mode: 'auto',
  overrides: {
    light: {
      '--ex': '#1f5fa8', '--ex-soft': '#ebf2fb',
      '--tip': '#946400', '--tip-soft': '#fbf3e0',
      '--warn': '#bf3b2c', '--warn-soft': '#fcedeb',
    },
    dark: {
      '--ex': '#82b4f2', '--ex-soft': '#101a28',
      '--tip': '#e8c066', '--tip-soft': '#231d10',
      '--warn': '#ff8b7b', '--warn-soft': '#2a1513',
    },
  },
}

/* ───────────────────────── 3. chapters / menu ───────────────────────── */
/*
 * id      → URL (#/<id>), letters/numbers/dashes only
 * no      → badge in the menu: a number for chapters, a letter for extra pages ('C')
 * group   → 'extra' puts the page in the second menu group (default: lessons)
 * part    → optional unit name; shown as a small label in the menu and next to "Chapter N"
 * source  → shown as "สรุปจาก <source>" under the title (slide file name, textbook chapter, …)
 * accent  → optional hex colour for this chapter only (headings, widgets, menu badge). With mode 'auto'
 *           pick a mid tone that reads on both light and dark backgrounds. Leave out = theme accent
 *           Here every part has its own colour: พื้นฐาน green · รายได้/ภาษี/ออม gold · ลงทุน/ประกัน blue ·
 *           หนี้/สินเชื่อ coral · การเงินในชีวิตจริง violet
 * Content → leave it out and the page shows as "เร็วๆ นี้" (coming soon)
 */
export const CHAPTERS: Chapter[] = [
  {
    id: 'financial-health',
    no: 1,
    part: 'พื้นฐานการเงิน',
    title: 'Financial Health, Planning & Goals',
    subtitle: 'สุขภาพการเงิน & เป้าหมาย',
    source: 'Slide01 - สำรวจสุขภาพทางการเงิน การวางแผนการเงิน การตั้งเป้าหมายทางการเงิน.pdf',
    blurb: 'สำรวจสุขภาพทางการเงิน การวางแผนการเงิน การตั้งเป้าหมายทางการเงิน',
    accent: '#2b8a68',
    Content: lazy(() => import('./chapters/01-financial-health/content.mdx')),
  },
  {
    id: 'everyday-economics',
    no: 2,
    part: 'พื้นฐานการเงิน',
    title: 'Economics & Finance in Everyday Life',
    subtitle: 'เศรษฐศาสตร์ในชีวิตประจำวัน',
    source: 'Slide02 - เศรษฐศาสตร์และการเงินในชีวิตประจำวัน.pdf',
    blurb: 'เศรษฐศาสตร์และการเงินในชีวิตประจำวัน',
    accent: '#2b8a68',
    Content: lazy(() => import('./chapters/02-everyday-economics/content.mdx')),
  },
  {
    id: 'financial-system',
    no: 3,
    part: 'พื้นฐานการเงิน',
    title: 'Financial System & Products Overview',
    subtitle: 'ระบบการเงิน & ผลิตภัณฑ์',
    source: 'Slide03 - Financial System and Products Overview.pdf',
    blurb: 'ภาพรวมระบบการเงินและผลิตภัณฑ์ทางการเงิน',
    accent: '#2b8a68',
    Content: lazy(() => import('./chapters/03-financial-system/content.mdx')),
  },
  {
    id: 'income',
    no: 4,
    part: 'รายได้ ภาษี และการออม',
    title: 'Income',
    subtitle: 'รายได้',
    source: 'Slide04 - รายได้.pdf',
    blurb: 'รายได้',
    accent: '#b07f12',
    Content: lazy(() => import('./chapters/04-income/content.mdx')),
  },
  {
    id: 'tax',
    no: 5,
    part: 'รายได้ ภาษี และการออม',
    title: 'Taxes',
    subtitle: 'ภาษี',
    source: 'Slide05 - ภาษี.pdf',
    blurb: 'ภาษี',
    accent: '#b07f12',
    Content: lazy(() => import('./chapters/05-tax/content.mdx')),
  },
  {
    id: 'savings',
    no: 6,
    part: 'รายได้ ภาษี และการออม',
    title: 'Savings Products',
    subtitle: 'ผลิตภัณฑ์การออม',
    source: 'Slide06 - ผลิตภัณฑ์การออม.pdf',
    blurb: 'ผลิตภัณฑ์การออม',
    accent: '#b07f12',
    Content: lazy(() => import('./chapters/06-savings/content.mdx')),
  },
  {
    id: 'tvm-risk-return',
    no: 7,
    part: 'การลงทุนและประกันภัย',
    title: 'TVM & Risk–Return Basics',
    subtitle: 'TVM & ความเสี่ยง-ผลตอบแทน',
    source: 'Slide07 - TVM and Risk Return Basics.pdf',
    blurb: 'มูลค่าเงินตามเวลา (TVM) และพื้นฐานความเสี่ยง–ผลตอบแทน',
    accent: '#3a76c4',
    Content: lazy(() => import('./chapters/07-tvm-risk-return/content.mdx')),
  },
  {
    id: 'investment-planning',
    no: 8,
    part: 'การลงทุนและประกันภัย',
    title: 'Investment Products & Investment Planning',
    subtitle: 'ผลิตภัณฑ์ & การวางแผนลงทุน',
    source: 'Slide08 - Investment Products and Investment Planning.pdf',
    blurb: 'ผลิตภัณฑ์การลงทุนและการวางแผนการลงทุน',
    accent: '#3a76c4',
    Content: lazy(() => import('./chapters/08-investment-planning/content.mdx')),
  },
  {
    id: 'sec-investor-rights',
    no: 9,
    part: 'การลงทุนและประกันภัย',
    title: "The SEC's Role & Investor Rights",
    subtitle: 'บทบาท ก.ล.ต. & สิทธิผู้ลงทุน',
    source: 'Slide09 - บทบาท กลต. และสิทธิของผู้ลงทุน.pdf',
    blurb: 'บทบาท กลต. และสิทธิของผู้ลงทุน',
    accent: '#3a76c4',
    Content: lazy(() => import('./chapters/09-sec-investor-rights/content.mdx')),
  },
  {
    id: 'valuation-diversification',
    no: 10,
    part: 'การลงทุนและประกันภัย',
    title: 'Asset Valuation & Portfolio Diversification',
    subtitle: 'มูลค่าสินทรัพย์ & กระจายความเสี่ยง',
    source: 'Slide10 - Asset Valuation and Portfolio Diversification.pdf',
    blurb: 'การประเมินมูลค่าสินทรัพย์และการกระจายความเสี่ยงของพอร์ต',
    accent: '#3a76c4',
    Content: lazy(() => import('./chapters/10-valuation-diversification/content.mdx')),
  },
  {
    id: 'insurance',
    no: 11,
    part: 'การลงทุนและประกันภัย',
    title: 'Insurance Products',
    subtitle: 'ผลิตภัณฑ์ประกันภัย',
    source: 'Slide11 - ผลิตภัณฑ์ประกันภัย.pdf',
    blurb: 'ผลิตภัณฑ์ประกันภัย',
    accent: '#3a76c4',
    Content: lazy(() => import('./chapters/11-insurance/content.mdx')),
  },
  {
    id: 'debt-basics',
    no: 12,
    part: 'หนี้และสินเชื่อ',
    title: 'What to Know About Debt',
    subtitle: 'สิ่งที่ควรรู้เกี่ยวกับหนี้',
    source: 'Slide12 - สิ่งที่ควรรู้เกี่ยวกับหนี้.pdf',
    blurb: 'สิ่งที่ควรรู้เกี่ยวกับหนี้',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/12-debt-basics/content.mdx')),
  },
  {
    id: 'credit-bureau',
    no: 13,
    part: 'หนี้และสินเชื่อ',
    title: 'Credit Bureau',
    subtitle: 'เครดิตบูโร',
    source: 'Slide13 - เครดิตบูโร.pdf',
    blurb: 'เครดิตบูโร',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/13-credit-bureau/content.mdx')),
  },
  {
    id: 'loans-1',
    no: 14,
    part: 'หนี้และสินเชื่อ',
    title: 'Types of Credit (Part 1)',
    subtitle: 'สินเชื่อประเภทต่าง ๆ (1)',
    source: 'Slide14 - สินเชื่อประเภทต่าง ๆ (1).pdf',
    blurb: 'สินเชื่อประเภทต่าง ๆ (1)',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/14-loans-1/content.mdx')),
  },
  {
    id: 'loans-2',
    no: 15,
    part: 'หนี้และสินเชื่อ',
    title: 'Types of Credit (Part 2)',
    subtitle: 'สินเชื่อประเภทต่าง ๆ (2)',
    source: 'Slide15 - สินเชื่อประเภทต่าง ๆ (2).pdf',
    blurb: 'สินเชื่อประเภทต่าง ๆ (2)',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/15-loans-2/content.mdx')),
  },
  {
    id: 'debt-restructuring',
    no: 16,
    part: 'หนี้และสินเชื่อ',
    title: 'Debt Restructuring',
    subtitle: 'การปรับโครงสร้างหนี้',
    source: 'Slide16 - การปรับโครงสร้างหนี้.pdf',
    blurb: 'การปรับโครงสร้างหนี้',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/16-debt-restructuring/content.mdx')),
  },
  {
    id: 'debt-resolution-steps',
    no: 17,
    part: 'หนี้และสินเชื่อ',
    title: 'Steps to Resolve Debt',
    subtitle: 'ขั้นตอนแก้หนี้',
    source: 'Slide17 - ขั้นตอนแก้หนี้.pdf',
    blurb: 'ขั้นตอนแก้หนี้',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/17-debt-resolution-steps/content.mdx')),
  },
  {
    id: 'debt-case-studies',
    no: 18,
    part: 'หนี้และสินเชื่อ',
    title: 'Debt Resolution Case Studies',
    subtitle: 'ตัวอย่างแก้หนี้',
    source: 'Slide18 - ตัวอย่างแก้หนี้.pdf',
    blurb: 'ตัวอย่างแก้หนี้',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/18-debt-case-studies/content.mdx')),
  },
  {
    id: 'consumer-rights',
    no: 19,
    part: 'หนี้และสินเชื่อ',
    title: 'Financial Consumer Rights',
    subtitle: 'สิทธิผู้ใช้บริการทางการเงิน',
    source: 'Slide19 - สิทธิผู้ใช้บริการทางการเงิน.pdf',
    blurb: 'สิทธิผู้ใช้บริการทางการเงิน',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/19-consumer-rights/content.mdx')),
  },
  {
    id: 'debt-law',
    no: 20,
    part: 'หนี้และสินเชื่อ',
    title: 'Debt-Related Laws',
    subtitle: 'กฎหมายที่เกี่ยวข้องกับหนี้',
    source: 'Slide20 - กฎหมายที่เกี่ยวข้องกับหนี้.pdf',
    blurb: 'กฎหมายที่เกี่ยวข้องกับหนี้',
    accent: '#cc5444',
    Content: lazy(() => import('./chapters/20-debt-law/content.mdx')),
  },
  {
    id: 'digital-finance-fraud',
    no: 21,
    part: 'การเงินในชีวิตจริง',
    title: 'Digital Finance & Financial Fraud',
    subtitle: 'การเงินดิจิทัล & ภัยการเงิน',
    source: 'Slide21 - การเงินดิจิทัลและภัยการเงิน.pdf',
    blurb: 'การเงินดิจิทัลและภัยการเงิน',
    accent: '#8a5cc4',
    Content: lazy(() => import('./chapters/21-digital-finance-fraud/content.mdx')),
  },
  {
    id: 'life-stage-planning',
    no: 22,
    part: 'การเงินในชีวิตจริง',
    title: 'Financial Planning Across Life Stages',
    subtitle: 'วางแผนการเงินตามช่วงชีวิต',
    source: 'Slide22 - การวางแผนการเงินในแต่ละช่วงชีวิต.pdf',
    blurb: 'การวางแผนการเงินในแต่ละช่วงชีวิต',
    accent: '#8a5cc4',
    Content: lazy(() => import('./chapters/22-life-stage-planning/content.mdx')),
  },
  {
    id: 'financial-psychology',
    no: 23,
    part: 'การเงินในชีวิตจริง',
    title: 'Financial Psychology',
    subtitle: 'จิตวิทยาการเงิน',
    source: 'Slide23 - จิตวิทยาการเงิน.pdf',
    blurb: 'จิตวิทยาการเงิน',
    accent: '#8a5cc4',
    Content: lazy(() => import('./chapters/23-financial-psychology/content.mdx')),
  },
  {
    id: 'cheat-sheet',
    no: 'C',
    group: 'extra',
    title: 'Key Points Review',
    subtitle: 'สรุปจุดสำคัญ',
    source: 'ทุกบท',
    blurb: 'ประเด็นสำคัญจากทุกบทสำหรับทบทวนรอบสุดท้าย (ห้องสอบห้ามนำโน้ตและเครื่องคิดเลขเข้า)',
    Content: lazy(() => import('./chapters/cheat-sheet/content.mdx')),
  },
  {
    id: 'exercises',
    no: 'E',
    group: 'extra',
    title: 'End-of-Chapter Exercises',
    subtitle: 'แบบฝึกหัดท้ายบท',
    source: 'myCourseVille (CUGE2604365) · src/chapters/exercises/questions.json',
    blurb: 'แบบฝึกหัดท้ายบทจาก myCourseVille ครบทั้ง 12 Chapter พร้อมเฉลยและคำอธิบาย',
    Content: lazy(() => import('./chapters/exercises/content.mdx')),
  },
  {
    id: 'quiz',
    no: 'Q',
    group: 'extra',
    title: 'Practice Quiz',
    subtitle: 'Quiz',
    source: 'src/chapters/quiz/questions.json',
    blurb: 'ฝึกทำข้อสอบปรนัย 4 ตัวเลือกแบบเดียวกับข้อสอบจริง รู้ผลทันที จำคะแนนไว้ในเบราว์เซอร์',
    Content: lazy(() => import('./chapters/quiz/content.mdx')),
  },
]

/* ───────────────────────── 4. floating panel ───────────────────────── */
/*
 * Set to null to hide the button. `tabs` can be STAT_TABLE_TABS (z / t / χ² tables, from
 * ./components/panel/statTables), EXAMPLE_TAB (./components/panel/exampleTab – copy it to make your own),
 * or any mix of them. Not used yet for this subject.
 */
export const floatingPanel: FloatingPanelConfig | null = null
