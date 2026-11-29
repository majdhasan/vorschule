import { GRADES, type Grade } from '../data/grades'
import { speak } from '../lib/speech'
import { t } from '../lib/i18n'
import { sfx } from '../lib/sfx'

type Props = { value: Grade | null; onChange: (g: Grade) => void }

/** Four big cards: which school stage? Tapping one says its name, so nobody has to read. */
export function GradePicker({ value, onChange }: Props) {
  return (
    <div className="grade-pick" role="radiogroup" aria-label={t('Klasse', 'Classe')}>
      {GRADES.map((g) => (
        <button
          key={g.id}
          role="radio"
          aria-checked={value === g.id}
          className={'grade-card' + (value === g.id ? ' on' : '')}
          onClick={() => {
            sfx.tap()
            onChange(g.id)
            speak(`${t(...g.say)}!`)
          }}
        >
          <span className="grade-badge">{g.badge}</span>
          <span className="grade-name">{t(...g.label)}</span>
          <span className="grade-hint">{t(...g.hint)}</span>
        </button>
      ))}
    </div>
  )
}
