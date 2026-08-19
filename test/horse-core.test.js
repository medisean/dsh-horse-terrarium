import test from 'node:test'
import assert from 'node:assert/strict'
import { currentStatusText, deriveHorseMood, horseMessage } from '../src/horse-core.ts'

const base = {
  hasCurrentSession: true,
  currentRunning: false,
  currentWaiting: false,
  currentCompleted: false,
  runningSessions: 0,
  sessionCount: 1,
}

test('waiting for approval takes priority over running', () => {
  assert.equal(deriveHorseMood({ ...base, currentRunning: true, currentWaiting: true }), 'waiting')
  assert.equal(currentStatusText({ ...base, currentWaiting: true }), '等待确认')
})

test('the horse gallops when any session is active', () => {
  assert.equal(deriveHorseMood({ ...base, runningSessions: 2 }), 'galloping')
  assert.match(horseMessage('galloping', 2), /好多任务/)
})

test('completion gives the horse a celebration mood', () => {
  assert.equal(deriveHorseMood({ ...base, currentCompleted: true }), 'celebrating')
  assert.equal(currentStatusText({ ...base, currentCompleted: true }), '刚刚完成')
})

test('an idle harness horse grazes', () => {
  assert.equal(deriveHorseMood(base), 'grazing')
  assert.match(horseMessage('grazing', 1), /吃口草/)
})
