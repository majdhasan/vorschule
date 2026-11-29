#!/usr/bin/env node
// Berli's anonymous usage report.
//
//   npm run stats            report (all months)
//   npm run stats -- 2026-12 report for one month
//   npm run stats -- --json  raw totals
//   npm run stats -- --file totals.txt   report from a local file ("count month fact" per line)
//
// Reading adds the server's tally lines up into totals and empties the list of single lines,
// so not even their order is kept. Env overrides: DEPLOY_HOST, DEPLOY_SSH_OPTS, GATEWAY_CONTAINER.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const args = process.argv.slice(2)
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined)
const onlyMonth = args.find((a) => /^\d{4}-\d{2}$/.test(a))

// A copy that failed half-way must not lose or double lines: the single lines are only emptied
// after the new totals are in place. Only a line written in that very instant could get lost.
const FOLD = `set -eu
cd /var/log/nginx
touch berli-counts.log berli-totals.txt
n=$(wc -l < berli-counts.log)
if [ "$n" -gt 0 ]; then
  { awk '{ print $1, $2, $3 }' berli-totals.txt; head -n "$n" berli-counts.log | awk '{ print 1, $1, $2 }'; } |
    awk '{ c[$2 " " $3] += $1 } END { for (k in c) print c[k], k }' | sort -k2 > berli-totals.new
  mv berli-totals.new berli-totals.txt
  tail -n +"$((n + 1))" berli-counts.log > berli-rest.tmp
  cat berli-rest.tmp > berli-counts.log
  rm -f berli-rest.tmp
fi
cat berli-totals.txt`

function load() {
  const file = opt('--file')
  if (file) return readFileSync(file, 'utf8')
  const host = process.env.DEPLOY_HOST ?? 'hetzner-donnaevolution'
  const opts = (process.env.DEPLOY_SSH_OPTS ?? '').split(' ').filter(Boolean)
  const gateway = process.env.GATEWAY_CONTAINER ?? 'meracoach-gateway-prod'
  return execFileSync('ssh', [...opts, host, `docker exec -i ${gateway} sh -s`], { input: FOLD, encoding: 'utf8' })
}

const rows = load().split('\n').filter(Boolean).map((l) => {
  const [n, month, fact] = l.trim().split(/\s+/)
  return { n: Number(n), month, f: fact.split('/') }
}).filter((r) => !onlyMonth || r.month === onlyMonth)

if (args.includes('--json')) {
  console.log(JSON.stringify(rows.map((r) => ({ count: r.n, month: r.month, fact: r.f.join('/') })), null, 2))
  process.exit(0)
}

const CLASS = ['Vorschule', '1. Klasse', '2. Klasse', '3. Klasse']
const months = [...new Set(rows.map((r) => r.month))].sort()
/** sum of all facts that match: a string must be equal, undefined matches everything */
const sum = (kind, ...parts) => rows.filter((r) => r.f[0] === kind && parts.every((p, i) => p === undefined || r.f[i + 1] === String(p))).reduce((a, r) => a + r.n, 0)
const pct = (a, b) => (b ? `${Math.round((a / b) * 100)} %` : '–')
const bar = (n, max) => '█'.repeat(max ? Math.max(n ? 1 : 0, Math.round((n / max) * 20)) : 0)
const head = (s) => console.log(`\n${s}\n${'─'.repeat(s.length)}`)
const list = (items) => { const max = Math.max(0, ...items.map((x) => x[1])); for (const [label, n, extra] of items) console.log(`  ${label.padEnd(24)} ${String(n).padStart(5)}  ${bar(n, max)}${extra ? '  ' + extra : ''}`) }
/** fewer rides than this say nothing about how hard a game is */
const ENOUGH = 10

if (!rows.length) {
  console.log('Nothing counted yet.')
  process.exit(0)
}
console.log(`Berli – anonymous usage${onlyMonth ? ` in ${onlyMonth}` : `, ${months[0]} to ${months[months.length - 1]}`}`)

const starts = sum('start')
head(`Started: ${starts} (${sum('start', undefined, 'c')} children, ${sum('start', undefined, 's')} brothers/sisters)`)
list(CLASS.map((c, g) => [c, sum('start', g), pct(sum('start', g), starts)]))
if (months.length > 1) list(months.map((m) => [m, rows.filter((r) => r.month === m && r.f[0] === 'start').reduce((a, r) => a + r.n, 0)]))
console.log(`  languages: ${sum('lang', 'de')} German, ${sum('lang', 'it')} Italian`)
console.log(`  one start = one name typed in; the same child on a second device counts twice`)

const on = sum('on')
console.log(`\nFrom here on only families who said yes (${on} yes for ${starts} starts).`)

head('Children who played, per month')
for (const m of months) {
  const at = (k, g) => rows.filter((r) => r.month === m && r.f[0] === k && (g === undefined || r.f[1] === String(g))).reduce((a, r) => a + r.n, 0)
  const kids = at('month')
  console.log(`  ${m}: ${kids} children, ${at('day')} days played${kids ? ` (${(at('day') / kids).toFixed(1)} per child)` : ''}, ${at('ride')} rides${at('day') ? ` (${(at('ride') / at('day')).toFixed(1)} per day)` : ''}   ${CLASS.map((c, g) => `${c} ${at('month', g)}`).join(' · ')}`)
}

head('Do they come back? Children who reached …')
list([2, 3, 7, 14, 30, 50, 100].map((d) => [`${d} days`, sum('back', d)]))

const games = [...new Set(rows.filter((r) => r.f[0] === 'ride').map((r) => r.f[2]))].map((g) => {
  const n = sum('ride', undefined, g)
  const stars = [0, 1, 2, 3].reduce((a, s) => a + s * sum('ride', undefined, g, s), 0)
  const left = sum('quit', undefined, g)
  return { g, n, avg: stars / n, left, quit: left / (n + left), fail: sum('ride', undefined, g, 0) / n }
})
head(`Rides: ${sum('ride')} finished, ${sum('quit')} left early (${pct(sum('quit'), sum('ride') + sum('quit'))})`)
list([['on the line', sum('kind', 'node')], ['playground', sum('kind', 'practice')], ['practising mistakes', sum('kind', 'mistakes')]])

head('Most played')
list([...games].sort((a, b) => b.n - a.n).slice(0, 10).map((x) => [x.g, x.n, `⌀ ${x.avg.toFixed(1)} of 3 stars`]))

const sure = games.filter((x) => x.n >= ENOUGH)
head('Too hard, too easy, boring?')
if (!sure.length) console.log(`  not enough rides yet (${ENOUGH} per game needed)`)
for (const x of sure.filter((y) => y.avg < 1.6 || y.fail > 0.25)) console.log(`  hard:   ${x.g} – ⌀ ${x.avg.toFixed(1)} stars, ${pct(x.fail, 1)} without a star, ${x.n} rides`)
for (const x of sure.filter((y) => y.avg > 2.85)) console.log(`  easy:   ${x.g} – ⌀ ${x.avg.toFixed(1)} stars, ${x.n} rides`)
for (const x of sure.filter((y) => y.quit > 0.25)) console.log(`  left:   ${x.g} – ${pct(x.quit, 1)} of the rides left early (${x.left})`)
if (sure.length && !sure.some((x) => x.avg < 1.6 || x.fail > 0.25 || x.avg > 2.85 || x.quit > 0.25)) console.log('  nothing stands out')

head('How far do they get? Lines finished')
for (const [g, c] of CLASS.entries()) { const l = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => sum('line', g, n)); if (l.some(Boolean)) console.log(`  ${c.padEnd(10)} ${l.map((n, i) => `L${i + 1}:${n}`).join('  ')}`) }

head('When do they play?')
list([['weekday', sum('when', 'wd')], ['weekend', sum('when', 'we')], ['morning (to 12)', sum('when', undefined, 'm')], ['noon (12–15)', sum('when', undefined, 'n')], ['afternoon (15–18)', sum('when', undefined, 'a')], ['evening (from 18)', sum('when', undefined, 'e')]])
