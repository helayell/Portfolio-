import { renderToString } from 'react-dom/server'
import { setRoot } from './cloud/data-url'
import { IDS } from './content'
import { describe, view, type Page } from './pages'

export const pages: Page[] = (['en', 'ar'] as const).flatMap((lang) => [null, ...IDS].map((project) => ({ lang, project })))
export const path = (p: Page) => `${p.lang === 'ar' ? 'ar/' : ''}${p.project ? `projects/${p.project}/` : ''}`
export function render(p: Page) { const root = '../'.repeat(path(p).split('/').length - 1) || './'; setRoot(root); return { html: renderToString(view(p)), root, ...describe(p) } }
