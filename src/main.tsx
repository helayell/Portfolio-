import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import type { Lang, ProjectId } from './content'
import { view } from './pages'

const root = document.getElementById('root')!, d = document.documentElement, page = view({ lang: (d.lang || 'en') as Lang, project: (d.dataset.project || null) as ProjectId | null })
if (root.firstElementChild) hydrateRoot(root, page)
else createRoot(root).render(page)
