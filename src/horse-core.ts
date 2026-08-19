export type HorseMood = 'grazing' | 'galloping' | 'waiting' | 'celebrating'

export interface HorseSignals {
  readonly hasCurrentSession: boolean
  readonly currentRunning: boolean
  readonly currentWaiting: boolean
  readonly currentCompleted: boolean
  readonly runningSessions: number
  readonly sessionCount: number
}

export function deriveHorseMood(signals: HorseSignals): HorseMood {
  if (signals.currentWaiting) return 'waiting'
  if (signals.currentRunning || signals.runningSessions > 0) return 'galloping'
  if (signals.currentCompleted) return 'celebrating'
  return 'grazing'
}

export function horseMessage(mood: HorseMood, sessionCount: number): string {
  switch (mood) {
    case 'galloping': return sessionCount > 1 ? '好多任务！我来回奔跑～' : '噔噔噔，我正在努力跑！'
    case 'waiting': return '我停下来等你的指令啦～'
    case 'celebrating': return '任务完成！给你一个响鼻！'
    case 'grazing': return '先吃口草，等下一场冒险 🌾'
  }
}

export function currentStatusText(signals: HorseSignals): string {
  if (signals.currentWaiting) return '等待确认'
  if (signals.currentRunning) return '正在奔跑'
  if (signals.currentCompleted) return '刚刚完成'
  if (!signals.hasCurrentSession) return '还没有选中会话'
  return '悠闲吃草'
}
