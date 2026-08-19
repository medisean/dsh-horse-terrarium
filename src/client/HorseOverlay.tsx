import { useMemo, useState } from 'react'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import { currentStatusText, deriveHorseMood, horseMessage, type HorseSignals } from '../horse-core.ts'
import css from './HorseOverlay.module.css'

type HorseOverlayProps = PropsRuntime<'shell.overlay'>

function makeSignals(
  sessionCount: number,
  runningSessions: number,
  current: {
    running: boolean
    pendingInteraction?: unknown
    completed?: boolean
  } | undefined,
): HorseSignals {
  return {
    hasCurrentSession: current !== undefined,
    currentRunning: current?.running ?? false,
    currentWaiting: current?.pendingInteraction !== undefined,
    currentCompleted: current?.completed === true,
    runningSessions,
    sessionCount,
  }
}

export function HorseOverlay({ useSessions }: HorseOverlayProps) {
  const [open, setOpen] = useState(false)
  const sessionCount = useSessions(state => state.ids.length)
  const runningSessions = useSessions(state => state.ids.reduce(
    (count, id) => count + (state.byId[id]?.running === true ? 1 : 0),
    0,
  ))
  const waitingSessions = useSessions(state => state.ids.reduce(
    (count, id) => count + (state.byId[id]?.pendingInteraction !== undefined ? 1 : 0),
    0,
  ))
  const completedSessions = useSessions(state => state.ids.reduce(
    (count, id) => count + (state.byId[id]?.completed === true ? 1 : 0),
    0,
  ))
  const current = useSessions(state => (
    state.current === undefined ? undefined : state.byId[state.current]
  ))

  const signals = useMemo(() => makeSignals(sessionCount, runningSessions, current), [
    current,
    runningSessions,
    sessionCount,
  ])
  const mood = deriveHorseMood(signals)
  const message = horseMessage(mood, sessionCount)

  return (
    <section className={css.root} data-horse-mood={mood} aria-label="Harness horse companion">
      {open && (
        <div className={css.card} role="status">
          <div className={css.cardHeader}>
            <span className={css.cardTitle}>马厩小报</span>
            <button type="button" className={css.close} onClick={() => { setOpen(false) }} aria-label="关闭马厩小报">×</button>
          </div>
          <p className={css.status}>{currentStatusText(signals)}</p>
          <p className={css.sessionName}>{current?.displayTitle ?? '未选择会话'}</p>
          <dl className={css.stats}>
            <div><dt>奔跑中</dt><dd>{runningSessions}</dd></div>
            <div><dt>待确认</dt><dd>{waitingSessions}</dd></div>
            <div><dt>刚完成</dt><dd>{completedSessions}</dd></div>
          </dl>
        </div>
      )}
      <button
        type="button"
        className={css.petButton}
        aria-expanded={open}
        aria-label={`${message} 点击查看会话概况`}
        onClick={() => { setOpen(value => !value) }}
      >
        <span className={css.bubble}>{message}</span>
        <span className={css.pet} role="img" aria-label="可爱的马">🐴</span>
        <span className={css.sparkle} aria-hidden="true">✦</span>
        <span className={css.grass} aria-hidden="true">🌱</span>
      </button>
    </section>
  )
}
