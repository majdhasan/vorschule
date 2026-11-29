import { useEffect, useState } from 'react'
import { CountInfo } from '../components/CountInfo'
import { GradePicker } from '../components/GradePicker'
import { Mascot } from '../components/Mascot'
import { gradeInfo, type Grade } from '../data/grades'
import { countAllowed, countLang, countStart } from '../lib/count'
import { useStore } from '../lib/store'
import { speak, stopSpeech } from '../lib/speech'
import { t, type Lang } from '../lib/i18n'

const LANGS: { id: Lang; flag: string; label: string }[] = [
  { id: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { id: 'it', flag: '🇮🇹', label: 'Italiano' },
]

/** First run: a grown-up picks the app language and types the child's name, then the school stage is chosen
 * and the grown-up decides about anonymous counting. */
export function Welcome({ onDone }: { onDone: () => void }) {
  const { setName, setGrade, setStats, lang, setLang } = useStore()
  const [step, setStep] = useState<'name' | 'grade' | 'count'>('name')
  const [name, setLocal] = useState('')
  const [grade, pickGrade] = useState<Grade | null>(null)
  const ok = name.trim().length > 0
  const pickLang = (l: Lang) => {
    stopSpeech()
    setLang(l)
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    if (step === 'count') void speak(t('Noch eine Frage an die Großen. Hol Mama oder Papa dazu!', 'Ancora una domanda per i grandi. Chiama mamma o papà!'))
    if (step !== 'grade') return
    speak(t(`Hallo ${name.trim()}! Gehst du noch in die Vorschule? Oder schon in die erste, zweite oder dritte Klasse?`, `Ciao ${name.trim()}! Vai ancora alla scuola dell'infanzia? O già in prima, seconda o terza elementare?`))
  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps

  const toGrade = () => {
    if (!ok) return void speak(t('Wie heißt du? Mama oder Papa können deinen Namen eintippen.', 'Come ti chiami? Mamma o papà possono scrivere il tuo nome.'))
    setStep('grade')
  }
  const toCount = () => {
    if (grade === null) return void speak(t('Tippe auf deine Klasse.', 'Tocca la tua classe.'))
    setStep('count')
  }
  const go = (stats: 'yes' | 'no') => {
    if (grade === null) return
    countStart(grade, 'child')
    countLang(lang)
    if (stats === 'yes') countAllowed(grade)
    setStats(stats)
    speak(t('Ich bin Berli, der Berliner Bär. Steig ein, wir fahren los!', "Sono Berli, l'orso di Berlino. Sali, si parte!"))
    setGrade(grade)
    setName(name.trim())
    onDone()
  }

  if (step === 'count') {
    return (
      <div className="welcome count-step">
        <Mascot mood="think" size={84} />
        <h1>{t('Eine Frage an die Großen', 'Una domanda per i grandi')}</h1>
        <p>
          {t('Berli zählt, wie viele Kinder in welcher Klasse anfangen – anonym, ohne Namen.', 'Berli conta quanti bambini iniziano in ogni classe – in modo anonimo, senza nomi.')}
        </p>
        <p>
          <b>{t('Darf Berli auch anonym mitzählen, wie geübt wird?', 'Berli può contare in modo anonimo anche come ci si esercita?')}</b>{' '}
          {t('Zum Beispiel, welche Spiele zu schwer sind. So wird Berli besser.', 'Per esempio quali giochi sono troppo difficili. Così Berli migliora.')}
        </p>
        <div className="count-choice">
          <button className="btn big" onClick={() => go('yes')}>
            👍 {t('Ja', 'Sì')}
          </button>
          <button className="btn big" onClick={() => go('no')}>
            👎 {t('Nein', 'No')}
          </button>
        </div>
        <details className="hint">
          <summary>{t('Was genau wird gezählt?', 'Che cosa si conta esattamente?')}</summary>
          <CountInfo />
        </details>
        <p className="muted small-print">{t('Im Elternbereich jederzeit änderbar.', "Si può cambiare in ogni momento nell'area genitori.")}</p>
        <button className="btn quiet small" onClick={() => setStep('grade')}>
          ⬅ {t('Zurück', 'Indietro')}
        </button>
      </div>
    )
  }

  if (step === 'grade') {
    return (
      <div className="welcome grade-step">
        <Mascot mood={grade === null ? 'wave' : 'happy'} size={84} />
        <h1>{t(`Hallo ${name.trim()}!`, `Ciao ${name.trim()}!`)}</h1>
        <button className="welcome-ask" onClick={() => speak(t('In welche Klasse gehst du?', 'Che classe fai?'))}>
          {t('In welche Klasse gehst du?', 'Che classe fai?')} <span aria-hidden>🔊</span>
        </button>
        <GradePicker value={grade} onChange={pickGrade} />
        <button className={'btn primary big welcome-go' + (grade !== null ? ' pulse' : '')} onClick={toCount} aria-disabled={grade === null}>
          {grade === null ? t('Weiter', 'Avanti') : `✓ ${t(...gradeInfo(grade).label)}`} ➜
        </button>
        <p className="muted small-print">{t('Die Klasse lässt sich später im Elternbereich ändern.', "La classe si può cambiare più tardi nell'area genitori.")}</p>
        <button className="btn quiet small" onClick={() => setStep('name')}>
          ⬅ {t('Zurück', 'Indietro')}
        </button>
      </div>
    )
  }

  return (
    <div className="welcome">
      <div className="lang-pick" role="radiogroup" aria-label="Sprache · Lingua">
        {LANGS.map((l) => (
          <button key={l.id} role="radio" aria-checked={lang === l.id} className={'lang-btn' + (lang === l.id ? ' on' : '')} onClick={() => pickLang(l.id)}>
            <span className="lang-flag">{l.flag}</span>
            {l.label}
          </button>
        ))}
      </div>
      <Mascot mood="wave" size={140} />
      <h1>{t('Hallo! Ich bin Berli.', 'Ciao! Sono Berli.')}</h1>
      <p>{t('Ich bin der Berliner Bär. Fahr mit mir durch die Stadt und werde fit für die Schule!', "Sono l'orso di Berlino. Viaggia con me per la città e preparati per la scuola!")}</p>
      <label className="welcome-label" htmlFor="name">{t('Wie heißt du?', 'Come ti chiami?')}</label>
      <input id="name" className="input big-input" value={name} onChange={(e) => setLocal(e.target.value)} placeholder={t('Dein Name', 'Il tuo nome')} onKeyDown={(e) => e.key === 'Enter' && toGrade()} />
      <button className={'btn primary big welcome-go' + (ok ? ' pulse' : '')} onClick={toGrade} aria-disabled={!ok}>
        {t('Weiter', 'Avanti')} ➜
      </button>
    </div>
  )
}
