import { ArrowLeft, ArrowRight } from 'lucide-react'
import { dataUrl } from '@/cloud/data-url'
import { DASHBOARD, FNU, IDS, STORY, WORDS, type Lang, type ProjectId } from '@/content'

const Pic = ({ f, alt, w, h, className = '' }: { f: string; alt: string; w: number; h: number; className?: string }) => <img src={dataUrl(`figs/${f}.webp`)} alt={alt} width={w} height={h} loading="lazy" className={className} />
const bar = (v: number) => <span className="bar-fill" style={{ width: `${v}%` }} />

function Figures({ id, lang }: { id: ProjectId; lang: Lang }) {
  const p = WORDS[lang].projects[id], c = p.captions, ar = lang === 'ar'
  if (id === 'lagoon') return (
    <>
      <figure><div className="overflow-x-auto" dir="ltr" tabIndex={0} role="group" aria-label={c[0]}><div className="min-w-[760px]"><Pic f="years" alt={c[0]} w={3850} h={420} className="w-full" /><div className="grid grid-cols-10 text-base font-bold">{FNU.map((_, i) => <span key={i} className="ps-3">{2017 + i}</span>)}</div></div></div><figcaption>{c[0]}</figcaption></figure>
      <figure><div className="columns" dir="ltr">{FNU.map((v, i) => <div key={i}><b>{v.toFixed(2)}</b><i style={{ height: `${(v / 3) * 150}px` }} /><span>{2017 + i}</span></div>)}</div><figcaption>{c[1]}</figcaption></figure>
    </>
  )
  if (id === 'jeddah') { const rows: [string, number][] = ar ? [['متجر', 70], ['غسيل سيارات', 67], ['بنزين 98', 6], ['شحن كهربائي', 5]] : [['Convenience store', 70], ['Car wash', 67], ['Gasoline 98', 6], ['Electric charging', 5]]
    return <div className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[minmax(0,400px)_1fr]"><figure><Pic f="jeddah" alt={c[0]} w={855} h={1500} className="mx-auto max-h-[640px] w-auto" /><figcaption>{c[0]}</figcaption></figure><figure><div className="rows">{rows.map(([n, v]) => <div key={n}><span>{n}</span><b>{v}%</b>{bar(v)}</div>)}</div><figcaption>{c[1]}</figcaption></figure></div> }
  if (id === 'khulays') return <div className="grid gap-8 md:grid-cols-2">{(['khulays1970', 'khulays2026'] as const).map((f, i) => <figure key={f}><Pic f={f} alt={c[i]} w={900} h={959} className="w-full" /><figcaption>{c[i]}</figcaption></figure>)}</div>
  if (id === 'vehicles') return <ol className="steps">{c.map((t) => <li key={t}>{t}</li>)}</ol>
  return <div className="grid gap-8 md:grid-cols-2"><figure className="md:col-span-2"><Pic f="lidar" alt={c[0]} w={1440} h={860} className="w-full" /><figcaption>{c[0]}</figcaption></figure>{(['geoid', 'terrain'] as const).map((f, i) => <figure key={f}><Pic f={f} alt={c[i + 1]} w={1440} h={860} className="w-full" /><figcaption>{c[i + 1]}</figcaption></figure>)}</div>
}

/** One project in detail. It opens over the 3D site, and also exists as a page of its own for sharing. */
export function ProjectPage({ id, lang, onBack, onOpen, href }: { id: ProjectId; lang: Lang; onBack?: () => void; onOpen?: (id: ProjectId) => void; href: (id: ProjectId | null) => string }) {
  const w = WORDS[lang], p = w.projects[id], next = IDS[(IDS.indexOf(id) + 1) % IDS.length], Back = lang === 'ar' ? ArrowRight : ArrowLeft, On = lang === 'ar' ? ArrowLeft : ArrowRight
  const go = (f?: () => void) => (f ? (e: React.MouseEvent) => { e.preventDefault(); f() } : undefined)
  return (
    <article className="project">
      <a className="back" href={href(null)} onClick={go(onBack)}><Back aria-hidden="true" />{w.back}</a>
      <h1>{p.title}</h1>
      <p className="intro">{p.intro}</p>
      <dl className="meta"><div><dt>{w.role}</dt><dd>{p.role}</dd></div><div><dt>{w.tools}</dt><dd>{p.tools}</dd></div><div><dt>{w.when}</dt><dd>{p.when}</dd></div></dl>
      <ul className="facts">{p.facts.map(([n, t]) => <li key={t}><strong>{n}</strong>{t}</li>)}</ul>
      <Figures id={id} lang={lang} />
      <div className="parts">{p.parts.map(([h, t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}</div>
      {id === 'jeddah' && <p className="flex flex-wrap items-center gap-x-6 gap-y-3"><a className="btn" href={DASHBOARD}>{w.jeddah.dashboard}</a><a href={STORY}>{w.jeddah.story}</a></p>}
      <a className="next" href={href(next)} onClick={go(onOpen && (() => onOpen(next)))}><span>{w.next}</span><strong>{w.projects[next].title}<On aria-hidden="true" /></strong></a>
    </article>
  )
}
