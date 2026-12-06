import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import test from 'node:test'

const sponsorData = await readFile(new URL('../data/sponsors.ts', import.meta.url), 'utf8')
const sponsorComponent = await readFile(new URL('../components/Sponsors.tsx', import.meta.url), 'utf8')
const footer = await readFile(new URL('../components/Footer.tsx', import.meta.url), 'utf8')
const homePage = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8')
const idHomePage = await readFile(new URL('../app/id/page.tsx', import.meta.url), 'utf8')
const openSourcePage = await readFile(new URL('../app/open-source/page.tsx', import.meta.url), 'utf8')
const idOpenSourcePage = await readFile(new URL('../app/id/open-source/page.tsx', import.meta.url), 'utf8')
const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8')

const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

async function assertPng(relativePath) {
  const file = new URL(`../public${relativePath}`, import.meta.url)
  const info = await stat(file)
  const content = await readFile(file)

  assert.ok(info.size > 1000, `${relativePath} should be a real brand asset`)
  assert.ok(content.subarray(0, 8).equals(pngSignature), `${relativePath} must be a PNG file`)
}

test('kenari media kit assets are shipped unmodified as PNG files', async () => {
  await assertPng('/brand/kenari-lockup.png')
  await assertPng('/brand/kenari-mark.png')

  assert.ok(sponsorData.includes("logoSrc: '/brand/kenari-lockup.png'"))
  assert.ok(sponsorData.includes("markSrc: '/brand/kenari-mark.png'"))
  assert.ok(sponsorData.includes('logoWidth: 1600'))
  assert.ok(sponsorData.includes('logoHeight: 500'))
  assert.ok(sponsorData.includes('name: \'kenari\''), 'The sponsor name must stay lowercase per the media kit')
})

test('kenari sponsor acknowledgement links to the product and the open-source grant', () => {
  assert.ok(sponsorData.includes("website: 'https://kenari.id'"))
  assert.ok(sponsorData.includes("grant: 'https://grant.kenari.id/'"))

  assert.ok(sponsorComponent.includes('sponsor.website'))
  assert.ok(sponsorComponent.includes('sponsor.grant'))
  assert.ok(sponsorComponent.includes('target="_blank"'))
  assert.ok(sponsorComponent.includes('rel="noreferrer"'))

  const hrefs = [...sponsorData.matchAll(/https?:\/\/[^']+/g)].map((match) => match[0])
  assert.ok(hrefs.length > 0)
  assert.ok(hrefs.every((href) => href.startsWith('https://')), 'Sponsor links must use HTTPS')
})

test('kenari brand palette and flat logo treatment follow the media kit rules', () => {
  const palette = ['#241F1B', '#B5362A', '#FBF6EE', '#6B5D51', '#ECDFD2', '#FFF4F0']

  for (const color of palette) {
    assert.ok(
      sponsorData.includes(color) || sponsorComponent.includes(color),
      `Missing media kit color: ${color}`
    )
  }

  assert.ok(!/linear-gradient|bg-gradient-to|drop-shadow|shadow-\[/i.test(sponsorComponent), 'Logo treatment must stay flat without gradients or shadows')
  assert.ok(!sponsorData.includes('Kenari'), 'Public sponsor copy must use the lowercase kenari name')
  assert.ok(!sponsorComponent.includes('>Kenari<'), 'Public sponsor component must use the lowercase kenari name')
})

test('kenari is acknowledged on both homepages, both open-source pages, and the footer', () => {
  for (const page of [homePage, idHomePage, openSourcePage, idOpenSourcePage]) {
    assert.ok(page.includes('SponsorCard'), 'Sponsor card should render on this page')
  }

  assert.ok(homePage.includes('<SponsorCard locale="en" />'))
  assert.ok(idHomePage.includes('<SponsorCard locale="id" />'))
  assert.ok(openSourcePage.includes('<SponsorCard locale="en" />'))
  assert.ok(idOpenSourcePage.includes('<SponsorCard locale="id" />'))

  assert.ok(footer.includes('SponsorFooterCredit'))
  assert.ok(sponsorComponent.includes('Didukung oleh'))
  assert.ok(sponsorComponent.includes('Supported by'))
})

test('README documents the kenari sponsor acknowledgement and brand source', () => {
  assert.ok(readme.includes('kenari'))
  assert.ok(readme.includes('https://kenari.id/docs/media-kit'))
})
