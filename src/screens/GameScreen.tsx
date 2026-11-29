import { useState, type ComponentType } from 'react'
import { ChoiceGame, type GameProps, type LessonOutcome, type Round } from '../components/ChoiceGame'
import { EndScreen, type Ticket } from '../components/EndScreen'
import { stopTitle } from '../components/stopTitle'
import { RewardsScreen } from '../components/RewardsScreen'
import { gameById, GAMES } from '../games'
import type { BuildCtx } from '../games/types'
import { ALL_NODES, findNode, lessonsOf, lineNumber, unitById } from '../data/path'
import { starsOf } from '../data/grades'
import { player, todaysQuests, useStore, type LessonResult, type Src } from '../lib/store'
import { countQuit, countRide } from '../lib/count'
import { stopSpeech } from '../lib/speech'
import { shuffle, todayKey } from '../lib/util'
import { t } from '../lib/i18n'

export type Launch =
  | { kind: 'node'; nodeId: string; gameId: string; level: number }
  | { kind: 'practice'; gameId: string; level: number; listen?: boolean }
  | { kind: 'mistakes' }

type Built = { gameId: string; level: number; rounds?: Round[]; Component?: ComponentType<GameProps> }

const stamp = (rounds: Round[], g: string, l: number): Round[] => rounds.map((r) => ({ ...r, src: { g, l, item: r.item } }))

function build(launch: Launch, ctx: BuildCtx, mistakes: Src[]): Built {
  if (launch.kind === 'mistakes') {
    const picked = mistakes.filter((m) => gameById(m.g)?.build).slice(0, 8)
    const groups = new Map<string, Src[]>()
    for (const m of picked) groups.set(`${m.g}|${m.l}`, [...(groups.get(`${m.g}|${m.l}`) ?? []), m])
    let rounds: Round[] = []
    for (const list of groups.values()) {
      const { g, l } = list[0]
      const items = list.map((m) => m.item).filter((x): x is string => !!x)
      rounds.push(...stamp(gameById(g).build!(l, { ...ctx, focus: items, count: list.length }), g, l))
    }
    // short lists are topped up with fresh questions from the same games
    for (const list of groups.values()) {
      if (rounds.length >= 5) break
      const { g, l } = list[0]
      rounds.push(...stamp(gameById(g).build!(l, { ...ctx, count: 2 }), g, l))
    }
    rounds = shuffle(rounds).slice(0, 8)
    return { gameId: 'mistakes', level: 1, rounds }
  }
  if (launch.kind === 'node' && launch.gameId === 'review') {
    const entry = findNode(launch.nodeId)!
    const unit = unitById(entry.node.kind === 'review' ? entry.node.unit : entry.unit.id)
    const games = [...new Set(lessonsOf(unit).map((l) => l.game))].map(gameById).filter((g) => g.build)
    const rounds = shuffle(games.flatMap((g) => stamp(g.build!(launch.level, { ...ctx, count: 2 }), g.id, launch.level))).slice(0, 10)
    return { gameId: 'review', level: launch.level, rounds }
  }
  const g = gameById(launch.gameId)
  if (g.build) return { gameId: g.id, level: launch.level, rounds: stamp(g.build(launch.level, ctx), g.id, launch.level) }
  return { gameId: g.id, level: launch.level, Component: g.component }
}

/** What the end-of-ride ticket shows for this launch. */
function ticketFor(launch: Launch): Ticket {
  if (launch.kind === 'mistakes') return { emoji: '🎯', title: t('Fehler üben', 'Ripassa gli errori'), color: '#7B5EA7' }
  if (launch.kind === 'practice') {
    const g = gameById(launch.gameId)
    return { emoji: g.emoji, title: t(g.title, g.titleIt), color: '#1F5F99' }
  }
  const entry = findNode(launch.nodeId)!
  const after = ALL_NODES[entry.index + 1]
  return {
    ...stopTitle(entry.node),
    color: entry.unit.color,
    line: lineNumber(entry.unit),
    stamps: true,
    nextStop: after && after.unit === entry.unit && after.node.kind !== 'chest' ? stopTitle(after.node).title : undefined,
  }
}

export function GameScreen({ launch, onHome }: { launch: Launch; onHome: () => void }) {
  const s = useStore()
  const [built] = useState(() => build(launch, { childName: s.childName }, s.mistakes))
  const [step, setStep] = useState<'play' | 'end' | 'rewards'>('play')
  const [result, setResult] = useState<LessonResult | null>(null)

  const close = () => {
    stopSpeech()
    onHome()
  }
  const quit = () => {
    countQuit(player(s), built.gameId)
    close()
  }

  const onFinish = (o: LessonOutcome) => {
    const lastDay = s.lastLessonDay
    const r = s.recordLesson({
      kind: launch.kind,
      nodeId: launch.kind === 'node' ? launch.nodeId : undefined,
      gameId: built.gameId,
      level: built.level,
      ...o,
    })
    const entry = launch.kind === 'node' ? findNode(launch.nodeId) : undefined
    countRide(player(s), built.gameId, launch.kind, r, lastDay, entry && lineNumber(entry.unit))
    setResult(r)
    setStep('end')
  }

  // the first ride of the day stamps the week card on the ticket itself: no extra screen
  const afterEnd = (r: LessonResult) => {
    if (r.adult) return close()
    const st = useStore.getState()
    const claimable = todaysQuests(st).every((q) => q.done) && st.questClaimDay !== todayKey()
    if (r.questsAfter > r.questsBefore || r.newStickers.length || r.newMedals.length || r.setsCompleted.length || claimable) setStep('rewards')
    else close()
  }

  if (step === 'end' && result) {
    const g = GAMES.find((x) => x.id === built.gameId)
    const levelUpText = g && result.levelUp ? `⬆️ ${g.emoji} ${t(g.title, g.titleIt)}: ${t('neue Stufe', 'nuovo livello')} ${'⭐'.repeat(starsOf(s.games[g.id]?.level ?? 1))}` : undefined
    const member = s.members.find((m) => m.id === s.activeMember)
    return <EndScreen result={result} ticket={ticketFor(launch)} levelUpText={levelUpText} playerName={member?.name} onNext={() => afterEnd(result)} />
  }
  if (step === 'rewards' && result) return <RewardsScreen result={result} onNext={close} />

  if (built.rounds) {
    return <ChoiceGame rounds={built.rounds} onFinish={onFinish} onClose={quit} listenOnly={launch.kind === 'practice' && launch.listen} />
  }
  const C = built.Component!
  return <C level={built.level} childName={s.childName} onFinish={onFinish} onClose={quit} />
}
