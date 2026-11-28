import type { PathNode } from '../data/path'
import { gameById } from '../games'
import { t } from '../lib/i18n'

/** Emoji and name of a stop, in the app language. */
export function stopTitle(node: PathNode) {
  if (node.kind === 'review') return { emoji: '🌟', title: t('Großes Quiz', 'Grande quiz') }
  if (node.kind === 'chest') return { emoji: '🎁', title: t('Wundertüte', 'Sacchetto a sorpresa') }
  const g = gameById(node.game)
  return { emoji: g.emoji, title: t(g.title, g.titleIt) }
}
