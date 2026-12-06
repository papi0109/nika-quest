import { test } from 'node:test'
import assert from 'node:assert/strict'
import { visit } from '../src/game/progress.ts'
import { areas, chapters, quests, skills } from '../src/data/content.ts'

test('visiting an area twice does not increase progress', () => {
  const visited = visit([], 'home')
  assert.equal(visit(visited,'home'), visited)
  assert.deepEqual(visit(visited,'guild'), ['home','guild'])
})

test('content covers the five areas, seven chapters and six projects', () => {
  assert.equal(areas.length,5)
  assert.equal(chapters.length,7)
  assert.equal(quests.length,6)
  assert.equal(skills.length,7)
  assert.ok(skills.every(group => Object.values(group.items).every(Boolean)))
})
