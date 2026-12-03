import type { MDXComponents } from 'mdx/types'
import { ExampleWidget } from '../interactive/ExampleWidget'
import { ExerciseOverview, ExerciseSet, QuizOverview, QuizSet } from '../quiz/Quiz'
import { ChapterColor } from './ChapterColor'
import { Callout, Def, Example, Tip, Warn } from './Callout'
import { Compare, CompareItem } from './Compare'
import { Figure } from './Figure'
import { Solution } from './Solution'

/**
 * Components every chapter's MDX can use without importing them.
 * Register new shared components (and every new widget) here.
 */
export const mdxComponents: MDXComponents = {
  // content boxes
  Callout,
  Def,
  Example,
  Warn,
  Tip,
  Solution,
  Compare,
  CompareItem,
  Figure,
  ChapterColor,
  // quiz page
  QuizOverview,
  QuizSet,
  // end-of-chapter exercises page
  ExerciseOverview,
  ExerciseSet,
  // widgets
  ExampleWidget,
}
