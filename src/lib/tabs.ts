/** 简历板块的标签页顺序，与 ui.ts 中 nav 的同名字段一一对应 */
export const resumeTabs = [
  'home',
  'about',
  'experience',
  'projects',
  'skills',
  'contact',
] as const

export type ResumeTab = (typeof resumeTabs)[number]

export const defaultResumeTab: ResumeTab = 'home'

export function isResumeTab(value: string): value is ResumeTab {
  return (resumeTabs as readonly string[]).includes(value)
}
