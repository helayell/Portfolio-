import { Dialog as Sheet } from '@base-ui/react/dialog'
import { ChevronDown } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ProjectPage } from '@/components/Project'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Slider } from '@/components/ui/slider'
import { ANCHOR, DASHBOARD, FNU, IDS, LINKEDIN, STORY, WORDS, type Lang, type ProjectId } from '@/content'

type Timed = 'islands' | 'khulays'
type Director = { hold: (act: Timed, v: number) => void; stop: () => void; measure: () => void }
type Scroller = { stop: () => void; start: () => void; destroy: () => void; scrollTo: (t: string | number, o?: object) => void }

/** One stop on the page. `length` is how many screens of scrolling it lasts, in hundredths. */
function Stop({ id, length, children, className = '' }: { id: string; length: number; children: ReactNode; className?: string }) {
  return <section id={id} style={{ height: `${length}svh` }}><div className={`pin ${className}`}>{children}</div></section>
}
function Years({ from, to, label, value, onChange }: { from: string; to: string; label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="years flex w-full max-w-[470px] items-center gap-4 text-xl font-bold" dir="ltr">
      <span>{from}</span><Slider aria-label={label} value={[value]} step={0.5} onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : (v as number))} className="years-slider min-w-0 flex-1" /><span>{to}</span>
    </div>
  )
}
const Key = ({ color, children }: { color: string; children: ReactNode }) => <span className="inline-flex items-center gap-2.5"><i className="size-3 rounded-full" style={{ background: color }} />{children}</span>
const fromHash = (): ProjectId | null => { const h = location.hash.slice(1).replace('project-', ''); return location.hash.startsWith('#project-') && (IDS as readonly string[]).includes(h) ? (h as ProjectId) : null }

export default function App({ lang: first }: { lang: Lang }) {
  const canvas = useRef<HTMLCanvasElement>(null), bar = useRef<HTMLSpanElement>(null), director = useRef<Director | null>(null), lenis = useRef<Scroller | null>(null), paused = useRef(false), opener = useRef<HTMLElement | null>(null), sheet = useRef<HTMLDivElement>(null)
  const [lang, setLang] = useState(first), [state, setState] = useState<'loading' | 'ready' | 'flat'>('loading'), [waiting, setWaiting] = useState(false), [open, setOpen] = useState<ProjectId | null>(null), [last, setLast] = useState<ProjectId>('lagoon')
  const [wave, setWave] = useState<Record<Timed, number>>({ islands: 0, khulays: 0 })
  const w = WORDS[lang], root = first === 'ar' ? '../' : './', other: Lang = lang === 'ar' ? 'en' : 'ar'
  const href = (id: ProjectId | null) => (id ? `${root}${lang === 'ar' ? 'ar/' : ''}projects/${id}/` : '#top')
  const drag = (act: Timed) => (v: number) => { director.current?.hold(act, v); setWave((o) => ({ ...o, [act]: v })) }

  // A project opens over the page. The address changes too, so the browser's Back button closes it.
  const show = useCallback((id: ProjectId | null) => { if (id) setLast(id); setOpen(id) }, [])
  useEffect(() => { const f = () => show(fromHash()); f(); addEventListener('hashchange', f); addEventListener('popstate', f); return () => { removeEventListener('hashchange', f); removeEventListener('popstate', f) } }, [show])
  const openProject = (id: ProjectId) => { if (!open) opener.current = document.activeElement as HTMLElement; history[open ? 'replaceState' : 'pushState']({ inside: true }, '', `#project-${id}`); show(id); sheet.current?.scrollTo(0, 0) }
  const close = () => { if (history.state?.inside) history.back(); else { history.replaceState(null, '', location.pathname + location.search); show(null) } }
  useEffect(() => { if (open) lenis.current?.stop(); else { paused.current = false; lenis.current?.start() } const t = open ? setTimeout(() => { paused.current = true }, 600) : 0; return () => clearTimeout(t) }, [open])
  useEffect(() => { const d = document.documentElement; d.lang = lang; d.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = WORDS[lang].title; director.current?.measure() }, [lang])

  useEffect(() => {
    let off = false
    const calm = matchMedia('(prefers-reduced-motion: reduce)'), phone = innerWidth < 760 || matchMedia('(pointer: coarse)').matches
    ;(async () => {
      try {
        const [{ createEngine }, { direct }, { default: Lenis }] = await Promise.all([import('./cloud/engine'), import('./cloud/director'), import('lenis')])
        const engine = await createEngine(canvas.current!, { count: phone ? 130000 : 420000, phone, still: calm.matches, progress: (p) => { if (bar.current) bar.current.style.transform = `scaleX(${p})` } })
        // Draw every block of text once, invisibly, so none of it has to be prepared while you scroll.
        await document.fonts.ready
        const site = canvas.current!.parentElement!, tick = () => new Promise((r) => { const t = setTimeout(r, 80); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); r(0) })) })
        site.classList.add('warm'); for (const pin of site.querySelectorAll('.pin')) { pin.classList.add('now'); await tick(); await tick(); pin.classList.remove('now') } site.classList.remove('warm')
        if (off) return
        if (!calm.matches) lenis.current = new Lenis({ autoRaf: true, lerp: 0.085, anchors: { duration: 2.4 } })
        director.current = direct(engine, { calm, paused: () => paused.current, onWaiting: setWaiting, onWave: (act, v) => setWave((o) => ({ ...o, [act]: v })) })
        setState('ready')
        // The opening plays first, then the other places load behind it.
        await new Promise((r) => setTimeout(r, calm.matches ? 0 : 1200)); if (!off) await engine.rest()
      } catch (e) { console.error(e); if (!off) { director.current?.stop(); setState('flat') } }
    })()
    return () => { off = true; director.current?.stop(); lenis.current?.destroy() }
  }, [])

  const more = (id: ProjectId) => <a className="more" href={href(id)} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); openProject(id) }}>{w.more}</a>
  const jump = (id: string) => { const s = document.getElementById(id)!; if (lenis.current) lenis.current.scrollTo(s.offsetTop + 2, { duration: 2.4 }); else scrollTo(0, s.offsetTop + 2) }

  return (
    <div className={`site ${state}`}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="labels" aria-hidden="true">
        <span data-label="here">{w.labels.here}</span><span data-label="islands">{w.labels.shura}</span><span data-label="stop">{w.labels.stopped} <b id="secs">0</b> {w.labels.seconds}</span><span data-label="home">{w.labels.jeddah}</span>
      </div>
      <nav aria-label={w.nav.main}>
        <a href="#about">{w.nav.about}</a>
        <DropdownMenu>
          <DropdownMenuTrigger className="menu-button">{w.nav.projects}<ChevronDown aria-hidden="true" /></DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={6} className="menu" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {IDS.map((id) => <DropdownMenuItem key={id} onClick={() => jump(ANCHOR[id])}>{w.projects[id].name}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </DropdownMenu>
        <a href="#skills" className="wide-only">{w.nav.skills}</a><a href="#contact">{w.nav.contact}</a>
        <a href={lang === 'ar' ? (first === 'ar' ? '../' : './') : first === 'ar' ? './' : 'ar/'} hrefLang={other} lang={other} onClick={(e) => { e.preventDefault(); setLang(other) }}>{w.nav.other}</a>
      </nav>
      <p className="load" role="status"><span ref={bar} className="bar" />{state === 'loading' ? w.loading : ''}</p>
      {waiting && <p className="wait" role="status">{w.waiting}</p>}

      <main>
        <Stop id="top" length={190} className="hero"><h1>{w.name}</h1><p className="text-[21px] leading-snug">{w.hero}</p></Stop>
        <Stop id="about" length={230}><h2>{w.hi}</h2>{w.me.map((t) => <p key={t}>{t}</p>)}<p className="font-bold text-sand">{w.scroll}</p></Stop>

        <Stop id="islands" length={330} className="hero"><h2>{w.islands.h}</h2><p>{w.islands.p}</p><Years from="2017" to="2026" label={w.islands.slider} value={wave.islands} onChange={drag('islands')} /></Stop>
        <Stop id="lagoon" length={430}>
          <h2>{w.lagoon.h}</h2><p>{w.lagoon.p}</p>
          <div className="year" aria-hidden="true" dir="ltr"><strong id="year">2017</strong><span><b id="fnu">2.55</b> {w.lagoon.unit}</span></div>
          <div className="scale" dir="ltr"><i /><span>{w.lagoon.clear}</span><span>{w.lagoon.cloudy}</span></div>
          <p className="sr-only">{w.lagoon.list}: {FNU.map((v, i) => `${2017 + i}: ${v}`).join('، ')}</p>
          {more('lagoon')}
        </Stop>
        <Stop id="jeddah" length={320}>
          <h2>{w.jeddah.h}</h2><p>{w.jeddah.p}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-1.5"><Key color="#ffa868">{w.jeddah.fuel}</Key><Key color="#68ffce">{w.jeddah.charging}</Key><Key color="#6ebaff">{w.jeddah.both}</Key></p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2"><a className="btn" href={DASHBOARD}>{w.jeddah.dashboard}</a><a className="py-2" href={STORY}>{w.jeddah.story}</a>{more('jeddah')}</div>
        </Stop>
        <Stop id="khulays" length={340}>
          <h2>{w.khulays.h}</h2><p>{w.khulays.p}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-1.5"><Key color="#f2d3ab">{w.khulays.old}</Key><Key color="#ff7a5c">{w.khulays.now}</Key><Key color="#4fbf86">{w.khulays.farms}</Key><Key color="#62d6ff">{w.khulays.wells}</Key></p>
          <Years from="1970" to="2026" label={w.khulays.slider} value={wave.khulays} onChange={drag('khulays')} />
          {more('khulays')}
        </Stop>
        <Stop id="road" length={320}><h2>{w.road.h}</h2><p>{w.road.p}</p><p className="note">{w.road.note}</p>{more('vehicles')}</Stop>
        <Stop id="workings" length={330}><h2>{w.workings.h}</h2><p>{w.workings.p}</p>{more('workings')}</Stop>

        <Stop id="skills" length={180}><h2>{w.skills.h}</h2><dl>{w.skills.list.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></Stop>
        <Stop id="contact" length={130}><h2 className="big">{w.contact.h}</h2><a className="btn" href={LINKEDIN}>{w.contact.linkedin}</a><p className="note">{w.contact.credits}</p></Stop>
      </main>

      <Sheet.Root open={!!open} onOpenChange={(v) => { if (!v) close() }}>
        <Sheet.Portal>
          <Sheet.Popup ref={sheet} className="sheet" data-lenis-prevent dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-label={w.projects[last].title} finalFocus={opener}>
            <ProjectPage id={last} lang={lang} href={href} onBack={close} onOpen={openProject} />
          </Sheet.Popup>
        </Sheet.Portal>
      </Sheet.Root>
    </div>
  )
}
