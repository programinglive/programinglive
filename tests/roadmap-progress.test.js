import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const progress = JSON.parse(await readFile(new URL('../data/development-progress.json', import.meta.url), 'utf8'))
const roadmap = await readFile(new URL('../docs/IMPLEMENTATION_ROADMAP.md', import.meta.url), 'utf8')
const siteContent = await readFile(new URL('../data/site-content.ts', import.meta.url), 'utf8')
const englishRoadmapPage = await readFile(new URL('../app/roadmap/page.tsx', import.meta.url), 'utf8')
const indonesianHomePage = await readFile(new URL('../app/id/page.tsx', import.meta.url), 'utf8')
const indonesianRoadmapPage = await readFile(new URL('../app/id/roadmap/page.tsx', import.meta.url), 'utf8')

const goalsByPriority = Object.fromEntries(progress.goals.map((goal) => [goal.priority, goal]))

function roadmapSection(priority) {
  const start = roadmap.indexOf(`## ${priority} `)
  assert.notEqual(start, -1, `Missing roadmap section ${priority}`)

  const remaining = roadmap.slice(start)
  const nextSection = remaining.indexOf('\n## ', 1)
  return nextSection === -1 ? remaining : remaining.slice(0, nextSection)
}

function programBlock(slug, occurrence = 0) {
  const matches = [...siteContent.matchAll(new RegExp(`slug: '${slug}'`, 'g'))]
  assert.ok(matches[occurrence], `Missing ${slug} program block ${occurrence + 1}`)

  const start = matches[occurrence].index
  const end = siteContent.indexOf('\n  },', start)
  return siteContent.slice(start, end)
}

test('P2 reports the unstarted Indonesia Emas pilot as in progress', () => {
  assert.equal(goalsByPriority.P2.status, 'In progress')
  assert.equal(goalsByPriority.P2.completed, 2)
  assert.equal(goalsByPriority.P2.total, 3)
  assert.match(goalsByPriority.P2.summary, /first concrete (community )?pilot is still being scoped/i)
  assert.match(roadmapSection('P2'), /^Status: in progress\./mi)
  assert.match(roadmapSection('P2'), /^- \[ \] Start with one small pilot project/m)
  assert.equal(programBlock('indonesia-emas-2045').match(/status: '([^']+)'/)?.[1], 'In development')
  assert.equal(programBlock('indonesia-emas-2045', 1).match(/status: '([^']+)'/)?.[1], 'Sedang dikembangkan')
})

test('P3 reports the verified open-source foundation and remaining readiness work', () => {
  assert.equal(goalsByPriority.P3.status, 'In progress')
  assert.equal(goalsByPriority.P3.completed, 3)
  assert.equal(goalsByPriority.P3.total, 6)
  assert.match(goalsByPriority.P3.summary, /project descriptions, repository documentation links, and the learning-level index are published/i)
  assert.match(goalsByPriority.P3.summary, /tested local setups.*issue-linked beginner opportunities.*remain in progress/i)
  assert.match(goalsByPriority.P3.summary, /Open Source Pathway program remains in development/i)
  assert.equal(programBlock('open-source-pathway').match(/status: '([^']+)'/)?.[1], 'In development')
  assert.equal(programBlock('open-source-pathway', 1).match(/status: '([^']+)'/)?.[1], 'Sedang dikembangkan')
  assert.match(roadmapSection('P3'), /^Status: in progress\./mi)
  assert.match(roadmapSection('P3'), /^- \[ \] Run and record the local setup for every featured repository\./m)
  assert.match(roadmapSection('P3'), /Open Source Pathway.*in development/i)
})

test('P7 stays complete and next-up points to the 2027 pilot scope decision', () => {
  assert.equal(goalsByPriority.P7.status, 'Complete')
  assert.equal(goalsByPriority.P7.completed, 4)
  assert.equal(goalsByPriority.P7.total, 4)
  assert.match(progress.updatedAt, /December 13, 2026/)
  assert.match(progress.updatedAtId, /13 Desember 2026/)
  assert.match(progress.nextUp, /2027.*pilot scope/i)
  assert.match(progress.nextUpId, /cakupan pilot.*2027/i)
  assert.doesNotMatch(progress.nextUp, /release|DNS|retire.*Blogger|Blogger.*retire/i)
  assert.match(englishRoadmapPage, /development-progress\.json/)
  assert.match(indonesianRoadmapPage, /development-progress\.json/)
})

test('Indonesian homepage and roadmap render localized progress data', () => {
  assert.ok(progress.goals.every((goal) => goal.titleId && goal.summaryId && goal.statusId))
  assert.equal(goalsByPriority.P2.statusId, 'Sedang berjalan')
  assert.equal(goalsByPriority.P3.statusId, 'Sedang berjalan')
  assert.match(indonesianHomePage, /developmentProgress\.updatedAtId/)
  assert.match(indonesianHomePage, /developmentProgress\.currentFocusId/)
  assert.match(indonesianHomePage, /developmentProgress\.nextUpId/)
  assert.match(indonesianHomePage, /goal\.titleId/)
  assert.match(indonesianHomePage, /goal\.summaryId/)
  assert.match(indonesianRoadmapPage, /developmentProgress\.updatedAtId/)
  assert.match(indonesianRoadmapPage, /developmentProgress\.currentFocusId/)
  assert.match(indonesianRoadmapPage, /developmentProgress\.nextUpId/)
  assert.match(indonesianRoadmapPage, /goal\.titleId/)
  assert.match(indonesianRoadmapPage, /goal\.summaryId/)
  assert.match(indonesianRoadmapPage, /goal\.statusId/)
  assert.doesNotMatch(indonesianRoadmapPage, /developmentProgress\.(?:updatedAt|currentFocus|nextUp)(?!Id)/)
})

test('English and Indonesian roadmap routes bypass stale full-route cache', () => {
  assert.match(englishRoadmapPage, /export const dynamic = ['"]force-dynamic['"]/, 'English roadmap must render current progress per request')
  assert.match(indonesianRoadmapPage, /export const dynamic = ['"]force-dynamic['"]/, 'Indonesian roadmap must render current progress per request')
  assert.equal(goalsByPriority.P3.completed, 3)
  assert.equal(goalsByPriority.P3.total, 6)
})

test('roadmap and bulletin milestone counts remain consistent', () => {
  const completed = progress.goals.reduce((sum, goal) => sum + goal.completed, 0)
  const total = progress.goals.reduce((sum, goal) => sum + goal.total, 0)

  assert.equal(completed, 35)
  assert.equal(total, 39)

  for (const goal of progress.goals) {
    const section = roadmapSection(goal.priority)
    const sectionCompleted = (section.match(/^- \[x\] /gm) ?? []).length
    const sectionPending = (section.match(/^- \[ \] /gm) ?? []).length

    assert.equal(goal.completed, sectionCompleted, `${goal.priority} completed count is out of sync`)
    assert.equal(goal.total, sectionCompleted + sectionPending, `${goal.priority} total count is out of sync`)
  }
})
