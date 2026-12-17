import type { Locale } from '../data/resume'
import { profile, siteConfig } from '../data/resume'
import { ui } from '../data/ui'

/** 生成中英文页面各自的 title、description、canonical、hreflang 等 head 信息 */
export function createResumeHead(lang: Locale) {
  const copy = ui[lang]
  const isZh = lang === 'zh'
  const pageUrl = isZh ? `${siteConfig.siteUrl}/` : `${siteConfig.siteUrl}/en/`
  const title = isZh
    ? `${profile.name.zh} · ${profile.role.zh}｜${copy.meta.titleSuffix}`
    : `${profile.name.en} · ${profile.role.en} | ${copy.meta.titleSuffix}`
  const description = copy.meta.description

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'author', content: profile.name[lang] },
      { name: 'theme-color', content: '#faf4ea' },
      { property: 'og:type', content: 'profile' },
      {
        property: 'og:site_name',
        content: `${profile.name[lang]} · ${profile.role[lang]}`,
      },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: pageUrl },
      { property: 'og:locale', content: copy.meta.ogLocale },
      {
        property: 'og:locale:alternate',
        content: ui[isZh ? 'en' : 'zh'].meta.ogLocale,
      },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    links: [
      { rel: 'canonical', href: pageUrl },
      { rel: 'alternate', hrefLang: 'zh-CN', href: `${siteConfig.siteUrl}/` },
      { rel: 'alternate', hrefLang: 'en', href: `${siteConfig.siteUrl}/en/` },
      {
        rel: 'alternate',
        hrefLang: 'x-default',
        href: `${siteConfig.siteUrl}/`,
      },
    ],
  }
}
