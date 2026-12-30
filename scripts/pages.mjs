// Pictures of the project pages and the menu. node scripts/pages.mjs <folder>
import { spawn } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
const out = process.argv[2], port = 9800 + Math.floor(Math.random() * 150), prof = `${out}/prof${port}`, U = 'http://localhost:4173/'; mkdirSync(out, { recursive: true })
const b = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [`--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--headless=new', '--use-angle=d3d11', '--enable-gpu', '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' }), wait = (ms) => new Promise((r) => setTimeout(r, ms)); let tab
for (let i = 0; i < 40 && !tab; i++) { await wait(200); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page') } catch {} }
const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let id = 0; const todo = {}
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) todo[d.id]?.(d.result); else if (d.method === 'Runtime.exceptionThrown') console.log('ERROR', d.params.exceptionDetails.exception?.description?.slice(0, 300)); else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') console.log('error', String(d.params.args[0]?.value ?? d.params.args[0]?.description).slice(0, 300)) }
const send = (method, params = {}) => new Promise((r) => { todo[++id] = r; ws.send(JSON.stringify({ id, method, params })) }), run = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.value
const size = (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 760 }), shot = async (n) => writeFileSync(`${out}/${n}.jpg`, Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 85 })).data, 'base64'))
await send('Runtime.enable'); await send('Page.enable')
for (const [n, p, w] of [['lagoon', 'projects/lagoon/', 1200], ['jeddah', 'projects/jeddah/', 1200], ['khulays', 'ar/projects/khulays/', 1200], ['vehicles', 'projects/vehicles/', 1200], ['workings', 'projects/workings/', 1200], ['m_lagoon', 'projects/lagoon/', 390], ['m_vehicles', 'ar/projects/vehicles/', 390]]) {
  await size(w, 900); await send('Page.navigate', { url: U + p }); await wait(900); const h = await run('document.documentElement.scrollHeight'); console.log(n, h, 'sideways', await run('document.documentElement.scrollWidth-innerWidth')); await size(w, h); await run("document.querySelectorAll('img').forEach(i=>i.loading='eager')"); await wait(600); await shot(n)
}
await size(1440, 810); await send('Page.navigate', { url: U }); await wait(9000)
await run("document.querySelector('.menu-button').click()"); await wait(500); await shot('menu'); await run("[...document.querySelectorAll('[data-slot=dropdown-menu-item]')].find(e=>e.textContent.includes('Stopped')).click()"); await wait(8500); await shot('jumped')
await run("document.querySelector('#road .more').focus();document.querySelector('#road .more').click()"); await wait(1200); await shot('sheet'); console.log('open', await run("location.hash+' '+document.querySelector('.sheet h1')?.textContent"))
await run("document.querySelector('.sheet .next').click()"); await wait(500); console.log('next', await run("location.hash+' '+document.querySelector('.sheet').scrollTop")); await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await wait(1000); console.log('closed', await run("JSON.stringify([location.hash,!!document.querySelector('.sheet'),document.activeElement.className])"))
await run("[...document.querySelectorAll('nav a')].at(-1).click()"); await wait(1500); await shot('switched'); console.log('language', await run("document.documentElement.lang+' '+document.documentElement.dir+' '+document.title"))
ws.close(); b.kill(); await wait(400); try { rmSync(prof, { recursive: true, force: true }) } catch {}
process.exit(0)
