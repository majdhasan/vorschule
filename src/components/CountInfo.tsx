import { t } from '../lib/i18n'

/** What is counted and what is not, in plain words. Keep in step with lib/count.ts. */
export function CountInfo() {
  return (
    <ul className="tips count-info">
      <li>{t('Immer: wie viele Kinder in welcher Klasse und Sprache anfangen.', 'Sempre: quanti bambini iniziano, in quale classe e lingua.')}</li>
      <li>
        {t(
          'Nur mit Ja: welche Spiele gespielt, abgebrochen und wie gut sie gelöst werden, geschaffte Linien, an wie vielen Tagen gespielt wird, und ob eher morgens, nachmittags oder am Wochenende.',
          'Solo con Sì: quali giochi si fanno, si interrompono e come vanno, linee completate, in quanti giorni si gioca e se più al mattino, al pomeriggio o nel fine settimana.',
        )}
      </li>
      <li>
        {t(
          'Gespeichert werden nur Zählstriche pro Monat auf dem eigenen Server: kein Name, keine IP-Adresse, keine Kennung, keine Uhrzeit, keine Cookies, keine anderen Firmen.',
          'Si salvano solo tacche mensili sul nostro server: nessun nome, nessun indirizzo IP, nessun identificativo, nessun orario, nessun cookie, nessuna altra azienda.',
        )}
      </li>
    </ul>
  )
}
