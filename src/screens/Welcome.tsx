import { useEffect, useState } from 'react'
import { GradePicker } from '../components/GradePicker'
import { Mascot } from '../components/Mascot'
import { gradeInfo, type Grade } from '../data/grades'
import { useStore } from '../lib/store'
import { speak, stopSpeech } from '../lib/speech'
import { t, type Lang } from '../lib/i18n'

const LANGS: { id: Lang; flag: string; label: string }[] = [
  { id: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { id: 'it', flag: '🇮🇹', label: 'Italiano' },
]

/** First run: a grown-up picks the app language and types the child's name, then the school stage is chosen. */
export function Welcome({ onDone }: { onDone: () => void }) {
  const { setName, setGrade, lang, setLang } = useStore()
  const [step, setStep] = useState<'name' | 'grade'>('name')
  const [name, setLocal] = useState('')
  const [grade, pickGrade] = useState<Grade | null>(null)
  const ok = name.trim().length > 0
  const pickLang = (l: Lang) => {
    stopSpeech()
    setLang(l)
  }

  useEffect(() => {
    if (step !== 'grade') return
    window.scrollTo(0, 0)
    speak(t(`Hallo ${name.trim()}! Gehst du noch in die Vorschule? Oder schon in die erste, zweite oder dritte Klasse?`, `Ciao ${name.trim()}! Vai ancora alla scuola dell'infanzia? O già in prima, seconda o terza elementare?`))
  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps

  const toGrade = () => {
    if (!ok) return void speak(t('Wie heißt du? Mama oder Papa können deinen Namen eintippen.', 'Come ti chiami? Mamma o papà possono scrivere il tuo nome.'))
    setStep('grade')
  }
  const go = () => {
    if (grade === null) return void speak(t('Tippe auf deine Klasse.', 'Tocca la tua classe.'))
    speak(t('Ich bin Berli, der Berliner Bär. Steig ein, wir fahren los!', "Sono Berli, l'orso di Berlino. Sali, si parte!"))
    setGrade(grade)
    setName(name.trim())
    onDone()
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
        <button className={'btn primary big welcome-go' + (grade !== null ? ' pulse' : '')} onClick={go} aria-disabled={grade === null}>
          {grade === null ? t("Los geht's!", 'Si parte!') : `✓ ${t(...gradeInfo(grade).label)} – ${t("los geht's!", 'si parte!')}`}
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
