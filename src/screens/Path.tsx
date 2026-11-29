import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { unitsOf, type PathNode, type Unit } from '../data/path'
import { gradeInfo } from '../data/grades'
import { THEMES } from '../data/misc'
import { gameById } from '../games'
import { capReached, daysInfo, nodePlayLevel, pathStatus, player, todaysQuests, useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { count, daysText, t } from '../lib/i18n'
import { readableDark, tint, todayKey } from '../lib/util'
import { Mascot } from '../components/Mascot'
import { Sheet } from '../components/Sheet'
import { QuestList } from '../components/Quests'
import { ChestReveal } from '../components/RewardReveal'
import { WeekCard } from '../components/WeekCard'
import { TRIP_STOPS, tripStop } from '../data/misc'
import { LineSign } from '../components/LineSign'
import { SchoolCone } from '../components/SchoolCone'
import { Stop, Terminus, type StopState } from '../components/Stop'
import { StopSheet, type StopSel } from '../components/StopSheet'
import type { Launch } from './GameScreen'

type Props = { onLesson: (l: Launch) => void }

const KM1: [string, string] = ['einen Kilometer', 'un chilometro']
const KM: [string, string] = ['Kilometer', 'chilometri']
const EMPTY = { xp: 0, gems: 0, stickers: [], setsCompleted: [] }

// Scroll position when a lesson was started; on return we restore it and glide to the new current stop.
let savedScroll: number | null = null

export function Path({ onLesson }: Props) {
  const s = useStore()
  useEffect(() => s.rollDay(), []) // eslint-disable-line react-hooks/exhaustive-deps
  const { member, own, grade, nodes } = player(s)
  const units = useMemo(() => unitsOf(grade), [grade])
  const status = useMemo(() => pathStatus(nodes, grade), [nodes, grade])
  const [sel, setSel] = useState<StopSel | null>(null)
  const [chest, setChest] = useState<Unit | null>(null)
  const [sheet, setSheet] = useState<null | 'quests' | 'league' | 'claim'>(null)
  const [away, setAway] = useState<null | 'up' | 'down'>(null)
  const currentRef = useRef<HTMLLIElement>(null)
  const capped = capReached(s)
  const dk = daysInfo(s)
  const quests = todaysQuests(s)
  const questsDone = quests.filter((q) => q.done).length
  const claimable = questsDone === quests.length && s.questClaimDay !== todayKey() && !s.activeMember
  const theme = THEMES.find((t) => t.id === s.theme) ?? THEMES[0]

  const unitStarts = units.reduce<number[]>((acc, _u, i) => [...acc, i === 0 ? 0 : acc[i - 1] + units[i - 1].nodes.length], [])

  // --- auto-scroll to where the child left off ---
  const scrollToCurrent = (smooth: boolean) => currentRef.current?.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' })
  useLayoutEffect(() => {
    if (savedScroll !== null) {
      window.scrollTo(0, savedScroll)
      savedScroll = null
      const tm = setTimeout(() => scrollToCurrent(true), 350)
      return () => clearTimeout(tm)
    }
    scrollToCurrent(false)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = currentRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setAway(e.isIntersecting ? null : e.boundingClientRect.top < 0 ? 'up' : 'down'), { rootMargin: '-80px 0px -100px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [status.currentIndex, grade])

  const start = (l: Launch) => {
    savedScroll = window.scrollY
    onLesson(l)
  }

  const openStop = (node: PathNode, unit: Unit, index: number) => {
    if (!status.isUnlocked(index)) {
      speak(t('Erst die Halte davor!', 'Prima le fermate precedenti!'))
      setSel({ node, unit, index })
      return
    }
    if (node.kind === 'chest') {
      const cone = unit.cone
      if (status.isDone(node.id)) return void speak(cone ? t('Deine Schultüte hast du schon geöffnet.', 'Hai già aperto il tuo cono della scuola.') : t('Diese Wundertüte hast du schon geöffnet.', 'Hai già aperto questo sacchetto a sorpresa.'))
      if (member && !own) return void speak(t('Die Überraschung darf nur das Kind öffnen.', 'Solo il bambino può aprire la sorpresa.'))
      setChest(unit)
      return
    }
    if (node.kind === 'review') speak(t('Das große Quiz! Alle Spiele dieser Linie gemischt.', 'Il grande quiz! Tutti i giochi di questa linea mescolati.'))
    else {
      const g = gameById(node.game)
      speak(t(g.title, g.titleIt))
    }
    setSel({ node, unit, index })
  }

  /** The big button on the current stop starts right away (no sheet in between). */
  const startStop = (node: PathNode) => {
    if (node.kind === 'chest') return
    const level = nodePlayLevel(node, nodes[node.id])
    start({ kind: 'node', nodeId: node.id, gameId: node.kind === 'review' ? 'review' : node.game, level })
  }

  // family trip: everyone's km this week add up (no ranking)
  const board = [{ id: '', name: s.childName, avatar: s.childAvatar, xp: s.childWeekXp }, ...s.members.map((m) => ({ id: m.id, name: m.name, avatar: m.avatar, xp: m.weekXp }))]
  const tripKm = board.reduce((a, b) => a + b.xp, 0)
  const trip = tripStop(tripKm)
  const tripSay = trip.next
    ? t(`Familien-Ausflug: Zusammen seid ihr diese Woche ${count(tripKm, KM1, KM)} gefahren. Noch ${count(trip.next.km - tripKm, KM1, KM)} bis ${trip.next.to[0]}!`, `Gita di famiglia: insieme questa settimana avete fatto ${count(tripKm, KM1, KM)}. Ancora ${count(trip.next.km - tripKm, KM1, KM)} fino ${trip.next.to[1]}!`)
    : t(`Familien-Ausflug: ${count(tripKm, KM1, KM)}! Ihr seid bis an die Ostsee gefahren!`, `Gita di famiglia: ${count(tripKm, KM1, KM)}! Siete arrivati fino al Mar Baltico!`)
  const goalPct = Math.min(1, s.daily.xp / s.dailyGoal)
  const chestCone = !!chest?.cone

  return (
    <div className={'path theme-' + (theme.id || 'standard')}>
      <header className="hello">
        <h1>{s.childName ? t(`Hallo ${s.childName}!`, `Ciao ${s.childName}!`) : t('Hallo!', 'Ciao!')}</h1>
        <div className="hello-stats">
          <button className="tstat" onClick={() => speak(t(`Du hast ${count(s.gems, ['eine Kastanie', 'una castagna'], ['Kastanien', 'castagne'])}. Im Kiosk kannst du damit Sachen kaufen.`, `Hai ${count(s.gems, ['eine Kastanie', 'una castagna'], ['Kastanien', 'castagne'])}. Al chiosco puoi comprarci delle cose.`))} aria-label={t(`${s.gems} Kastanien`, `${s.gems} castagne`)}>
            <span className="tstat-ic">🌰</span> {s.gems}
          </button>
          <button className="tstat" onClick={() => speak(goalPct >= 1 ? t('Tagesziel geschafft!', 'Traguardo di oggi raggiunto!') : t(`Noch ${count(s.dailyGoal - s.daily.xp, KM1, KM)} bis zum Tagesziel.`, `Ancora ${count(s.dailyGoal - s.daily.xp, KM1, KM)} al traguardo di oggi.`))} aria-label={t(`${s.xp} Kilometer, Tagesziel`, `${s.xp} chilometri, traguardo di oggi`)}>
            <span className="goal-ring" style={{ ['--p' as string]: `${goalPct * 360}deg` } as React.CSSProperties}>
              <span>🚋</span>
            </span>
            {s.xp} km
          </button>
        </div>
      </header>

      {member && (
        <div className="adult-banner">
          <span>
            {member.avatar} {member.name} {t('spielt gerade', 'sta giocando')}
            {own && ` · ${t(...gradeInfo(grade).label)}`}
          </span>
          <button className="btn small quiet" onClick={() => s.setActiveMember('')}>
            {t('Zurück zu', 'Torna a')} {s.childName}
          </button>
        </div>
      )}

      {capped && (
        <div className="cap-banner">
          <Mascot mood="sleep" size={56} />
          <div>
            <b>{t('Berli macht Pause – bis morgen!', 'Berli fa una pausa – a domani!')}</b>
            <div className="muted">{t(`Heute hast du schon ${s.daily.lessons} Fahrten geschafft. Toll!`, `Oggi hai già fatto ${s.daily.lessons} viaggi. Bravo!`)}</div>
          </div>
        </div>
      )}

      <WeekCard
        lessonDays={s.lessonDays}
        days={dk.days}
        onClick={() => speak(dk.days ? t(`Schon ${daysText(dk.days)}! ${dk.doneToday ? 'Heute hast du schon deine Pfote.' : 'Fahr heute mit, dann bekommst du eine Pfote.'}`, `Già ${daysText(dk.days)}! ${dk.doneToday ? 'Oggi hai già la tua zampa.' : 'Fai un viaggio oggi e ricevi una zampa.'}`) : t('Fahr heute mit Berli, dann bekommst du deine erste Pfote!', 'Fai un viaggio con Berli oggi e ricevi la tua prima zampa!'))}
      />

      <div className="chips-row">
        <button className={'chip-card' + (claimable ? ' glow' : '')} onClick={() => { setSheet('quests'); speak(claimable ? t('Hol dir deine Belohnung!', 'Prendi il tuo premio!') : t('Berlis Heute-Zettel', 'Il foglietto di Berli')) }}>
          <span className="chip-emoji">{claimable ? '🎁' : '📝'}</span>
          <span className="chip-main">
            <span className="chip-title">{t('Heute', 'Oggi')}</span>
            <span className="mini-bar"><span style={{ width: `${(questsDone / quests.length) * 100}%` }} /></span>
          </span>
          <span className="chip-num">{questsDone}/{quests.length}</span>
        </button>
        <button className="chip-card" onClick={() => { setSheet('league'); speak(tripSay) }}>
          <span className="chip-emoji">🧺</span>
          <span className="chip-main">
            <span className="chip-title">{t('Familie', 'Famiglia')}</span>
            <span className="chip-sub">{tripKm} km {trip.next ? `→ ${trip.next.emoji}` : '🏁'}</span>
          </span>
        </button>
      </div>

      {units.map((unit, ui) => {
        const unitStart = unitStarts[ui]
        const last = !!unit.cone
        const doneCount = unit.nodes.filter((n) => status.isDone(n.id)).length
        const vars = { ['--c' as string]: unit.color, ['--t' as string]: tint(unit.color, 0.86), ['--sign' as string]: readableDark(unit.color, 4.5) } as React.CSSProperties
        return (
          <section key={unit.id} className="line" style={vars}>
            <LineSign unit={unit} number={ui + 1} done={doneCount} total={unit.nodes.length} reached={status.isUnlocked(unitStart)} />
            <ol className="track">
              {unit.nodes.map((node, ni) => {
                const index = unitStart + ni
                const current = index === status.currentIndex
                const state: StopState = status.isDone(node.id) ? 'done' : current ? 'current' : 'locked'
                const ref = current ? currentRef : undefined
                if (node.kind === 'chest') return <Terminus key={node.id} ref={ref} unit={unit} last={last} state={state} onOpen={() => openStop(node, unit, index)} />
                const deco = theme.deco.length && !current && index % 2 === 0 ? theme.deco[(index * 3) % theme.deco.length] : null
                return (
                  <Stop
                    key={node.id}
                    ref={ref}
                    node={node}
                    unit={unit}
                    state={state}
                    crowns={nodes[node.id]?.crowns ?? 0}
                    capped={capped}
                    deco={deco}
                    onOpen={() => openStop(node, unit, index)}
                    onStart={() => startStop(node)}
                  />
                )
              })}
            </ol>
          </section>
        )
      })}

      <div className="path-end">
        <Mascot mood="happy" size={80} />
        {status.currentIndex >= status.total && grade < 3 ? (
          <p>{t('Alle Linien geschafft! Eltern können im Elternbereich die nächste Klasse einstellen.', "Tutte le linee completate! I genitori possono impostare la classe successiva nell'area genitori.")}</p>
        ) : (
          <p>{t('Bald fahren neue Linien!', 'Presto partiranno nuove linee!')}</p>
        )}
      </div>

      {away && (
        <button className={'ride-on ' + away} onClick={() => scrollToCurrent(true)}>
          🚋 {t('Weiterfahren', 'Continua il viaggio')} {away === 'up' ? '⬆' : '⬇'}
        </button>
      )}

      <StopSheet sel={sel} nodes={nodes} status={status} capped={capped} onClose={() => setSel(null)} onStart={(l) => { setSel(null); start(l) }} />

      <Sheet open={sheet === 'quests'} onClose={() => setSheet(null)} light>
        <h2 className="sheet-h">📝 {t('Berlis Heute-Zettel', 'Il foglietto di Berli')}</h2>
        <QuestList />
        {claimable ? (
          <button className="btn reward block pulse" onClick={() => setSheet('claim')}>
            🎁 {t('Belohnung holen', 'Prendi il premio')}
          </button>
        ) : (
          <p className="muted small-print">{t('Alle drei geschafft? Dann gibt es eine Wundertüte mit 🌰 und einem Sticker!', 'Fatte tutte e tre? Allora c’è un sacchetto a sorpresa con 🌰 e un adesivo!')}</p>
        )}
      </Sheet>

      <Sheet open={sheet === 'league'} onClose={() => setSheet(null)} light>
        <h2 className="sheet-h">🧺 {t('Familien-Ausflug', 'Gita di famiglia')}</h2>
        <p className="muted small-print">{t(`Alle fahren zusammen: diese Woche ${tripKm} km. Jeden Montag beginnt ein neuer Ausflug.`, `Tutti insieme: questa settimana ${tripKm} km. Ogni lunedì inizia una nuova gita.`)}</p>
        <div className="trip" role="img" aria-label={tripSay}>
          <span className="trip-rail">
            <span className="trip-fill" style={{ width: `${Math.min(1, tripKm / TRIP_STOPS[TRIP_STOPS.length - 1].km) * 100}%` }} />
          </span>
          {TRIP_STOPS.map((x) => (
            <span key={x.km} className={'trip-stop' + (tripKm >= x.km ? ' on' : '')} style={{ left: `${(x.km / TRIP_STOPS[TRIP_STOPS.length - 1].km) * 100}%` }}>
              <span className="trip-emoji">{x.emoji}</span>
              <span className="trip-name">{t(x.de, x.it)}</span>
              <span className="trip-km">{x.km} km</span>
            </span>
          ))}
          <span className="trip-basket" style={{ left: `${Math.min(1, tripKm / TRIP_STOPS[TRIP_STOPS.length - 1].km) * 100}%` }}>🧺</span>
        </div>
        {s.lastWeekTotal > 0 && <p className="muted small-print">{t(`Letzte Woche: ${s.lastWeekTotal} km`, `La settimana scorsa: ${s.lastWeekTotal} km`)}</p>}
        <ul className="league">
          {board.map((b) => (
            <li key={b.id || 'child'} className={b.id === '' ? 'me' : ''}>
              <span className="league-avatar">{b.avatar}</span>
              <span className="league-name">{b.name || t('Ich', 'Io')}</span>
              <span className="league-xp">{b.xp} km</span>
            </li>
          ))}
        </ul>
        {!s.members.length && <p className="muted small-print">{t('Mama, Papa & Co. können im Elternbereich mitspielen.', 'Mamma, papà & co. possono giocare dall’area genitori.')}</p>}
      </Sheet>

      {sheet === 'claim' && (
        <div className="overlay-screen">
          <ChestReveal title={t('Heute-Zettel geschafft!', 'Foglietto completato!')} open={() => s.claimQuests() ?? EMPTY} onDone={() => setSheet(null)} />
        </div>
      )}
      {chest && (
        <div className="overlay-screen">
          <ChestReveal
            title={chestCone ? t('Du bist an der Schule! Deine Schultüte!', 'Eccoti a scuola! Il tuo cono della scuola!') : t('Eine Wundertüte!', 'Un sacchetto a sorpresa!')}
            emoji={chestCone ? <SchoolCone size={140} /> : undefined}
            cone={chestCone}
            open={() => s.openChest(`chest-${chest.id}`)}
            onDone={() => setChest(null)}
          />
        </div>
      )}
    </div>
  )
}
