// Backup / restore of the saved progress, so it survives a new device, a reinstalled
// home-screen app or the browser clearing site data.
import { STORE_KEY, STORE_VERSION, useStore } from './store'
import { todayKey } from './util'

const BEFORE_RESTORE_KEY = `${STORE_KEY}-before-restore`

/** Ask the browser not to evict our storage when space runs low (best effort, no prompt on most browsers). */
export async function keepStorage() {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist()
  } catch {
    /* not supported – nothing to do */
  }
}

/**
 * Save the progress as a JSON file. Uses the share sheet where it can take files
 * (iPad/iPhone: "Save to Files"), otherwise a normal download.
 */
export async function exportBackup(): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const raw = localStorage.getItem(STORE_KEY) ?? JSON.stringify({ state: {}, version: STORE_VERSION })
  const name = `berli-backup-${todayKey()}.json`
  const file = new File([raw], name, { type: 'application/json' })
  // share sheet only on touch devices; desktops get a plain download
  const touch = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: name })
      return 'shared'
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelled'
      // share failed for another reason – fall back to a download
    }
  }
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return 'downloaded'
}

export type RestoreError = 'unreadable' | 'not-berli' | 'too-new'

/** Check a backup file's text; returns the parsed value or the reason it can't be used. */
export function parseBackup(text: string): { ok: true; raw: string } | { ok: false; error: RestoreError } {
  let v: unknown
  try {
    v = JSON.parse(text)
  } catch {
    return { ok: false, error: 'unreadable' }
  }
  const o = v as { state?: unknown; version?: unknown }
  const st = o?.state as Record<string, unknown> | undefined
  if (!st || typeof st !== 'object' || typeof o.version !== 'number' || typeof st.nodes !== 'object') return { ok: false, error: 'not-berli' }
  if (o.version > STORE_VERSION) return { ok: false, error: 'too-new' }
  return { ok: true, raw: JSON.stringify(v) }
}

/** Replace the current progress with a backup. The previous progress is kept under a side key. */
export async function restoreBackup(file: File): Promise<{ ok: true } | { ok: false; error: RestoreError }> {
  const parsed = parseBackup(await file.text())
  if (!parsed.ok) return parsed
  const current = localStorage.getItem(STORE_KEY)
  if (current) localStorage.setItem(BEFORE_RESTORE_KEY, current)
  const stats = useStore.getState().stats // a decision for this device, not part of the progress
  localStorage.setItem(STORE_KEY, parsed.raw)
  // re-read storage (runs the normal migration for older backups)
  await useStore.persist.rehydrate()
  const st = useStore.getState()
  useStore.setState({ stats })
  st.setParentUnlocked(true) // stay in the parents area that started the restore
  st.rollDay()
  return { ok: true }
}
