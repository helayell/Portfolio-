import App from './App'
import { ProjectPage } from './components/Project'
import { WORDS, type Lang, type ProjectId } from './content'

/** Which page this is comes from <html lang data-project>, so each page can be opened and shared on its own. */
export type Page = { lang: Lang; project: ProjectId | null }
export const view = ({ lang, project }: Page) => (project
  ? <main className="sheet alone"><ProjectPage id={project} lang={lang} href={(id) => (id ? `../${id}/` : '../../')} /></main>
  : <App lang={lang} />)
export const describe = ({ lang, project }: Page) => { const w = WORDS[lang]; return project ? { title: `${w.projects[project].title} | ${w.title}`, text: w.projects[project].intro } : { title: w.title, text: w.description } }
