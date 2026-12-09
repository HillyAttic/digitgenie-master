import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const html = readFileSync(new URL('../public/homepages/latest.htm', import.meta.url), 'utf8')
const icons = readFileSync(new URL('../public/homepages/font-awesome.min.css', import.meta.url), 'utf8')

assert.equal((html.match(/<img class="(?:brand__logo|footer__logo) dg-logo" src="\/digitgenie-logo\.png"/g) || []).length, 2)
assert.ok(html.includes('href="/homepages/font-awesome.min.css"'))
assert.ok(!/>[^<]*Innoventure[^<]*</.test(html))
for (const match of html.matchAll(/class="[^"]*\b(fa-(?:solid|brands|regular)\s+fa-[\w-]+)/g)) {
  assert.ok(icons.includes(`.${match[1].split(' ')[1]}:before`), `Missing icon: ${match[1]}`)
}
for (const asset of ['public/homepages/font-awesome.min.css', 'public/homepages/fa-solid-900.woff2', 'public/homepages/fa-brands-400.woff2', 'public/homepages/fa-regular-400.woff2', 'public/digitgenie-logo.png']) {
  assert.ok(existsSync(new URL(`../${asset}`, import.meta.url)), `Missing asset: ${asset}`)
}
console.log('Latest homepage branding and icon checks passed')
