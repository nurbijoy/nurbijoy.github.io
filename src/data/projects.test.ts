import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { projects } from './projects'

const expectedIds = [
  'kanun-bangladesh',
  'iba-coach',
  'bangla-dictionary',
  'buet-infosec-archive',
  'central-bank-prep',
  'quick-control',
  'anchorage',
  'memory-lab',
  'vocab-champion',
  'prep-arena',
  'dokan-hisab',
  'lite-pdf',
]

/** Existing release artifacts verified before being copied into public/. */
const androidReleases = [
  { id: 'iba-coach', version: '0.1.5', bytes: 12_742_367, sha256: '7b502050c49430e449b38b8439202035691a833ebb9ea59896ef5f958e9b2bc9' },
  { id: 'bangla-dictionary', version: '2.0.0', bytes: 25_041_708, sha256: '4618462161abb46fd9ac90b457f6031fe01c8e057ef7222737ad725262db617a' },
  { id: 'buet-infosec-archive', version: '1.0.0', bytes: 2_161_263, sha256: '7c8d7bedcb5447b8f3fcdd6f8888262e27b8ac1b4e33e343bb18f54fab42d7cf' },
  { id: 'quick-control', version: '1.1.0', bytes: 1_265_938, sha256: 'eb8458d9318ce0fa976dd3c0bdc69648154444263a8bfe3577f740f98d97505e' },
]

function publicFile(href: string) {
  expect(href).toMatch(/^\/(?:projects|downloads)\/[^/]+$/)
  return fileURLToPath(new URL(`../../public${href}`, import.meta.url))
}

describe('featured project collection', () => {
  it('includes every requested project exactly once', () => {
    expect(projects.map(({ id }) => id)).toEqual(expectedIds)
  })

  it('gives every card useful features, artwork and a project write-up', () => {
    for (const project of projects) {
      expect(project.highlights.length, project.id).toBeGreaterThanOrEqual(2)
      expect(project.highlights.every((feature) => feature.trim().length > 0), project.id).toBe(true)
      expect(project.platforms.length, project.id).toBeGreaterThan(0)
      expect(project.blurb.trim().length, project.id).toBeGreaterThan(0)
      expect(project.case.problem.trim().length, project.id).toBeGreaterThan(0)
      expect(project.case.approach.trim().length, project.id).toBeGreaterThan(0)
      expect(project.cover.headline.trim().length, project.id).toBeGreaterThan(0)
      expect(project.cover.accent, project.id).toMatch(/^#[\da-f]{6}$/i)
      if (project.image) expect(project.imageAlt?.trim().length, project.id).toBeGreaterThan(0)
      if (!project.download && !project.live) expect(project.availability?.trim().length, project.id).toBeGreaterThan(0)
    }
  })

  it('ships every local icon, image and download referenced by a card', () => {
    for (const project of projects) {
      const paths = [project.icon, project.image, project.download?.href].filter(
        (href): href is string => !!href?.startsWith('/'),
      )
      for (const href of paths) {
        const file = publicFile(href)
        expect(existsSync(file), `${project.id}: ${href}`).toBe(true)
        expect(statSync(file).isFile(), href).toBe(true)
        expect(statSync(file).size, href).toBeGreaterThan(0)
      }
    }
  })

  it.each(androidReleases)('links $id to its verified release artifact and metadata', ({ id, version, bytes, sha256 }) => {
    const project = projects.find((item) => item.id === id)!
    expect(project.platforms).toContain('Android')
    expect(project.download).toEqual({
      href: `/downloads/${id}-${version}.apk`,
      label: 'Download APK',
      version: `v${version}`,
      size: `${(bytes / 1_000_000).toFixed(1)} MB`,
    })
    const apk = readFileSync(publicFile(project.download!.href))
    expect(apk.byteLength).toBe(bytes)
    expect(apk.subarray(0, 4).toString('hex')).toBe('504b0304')
    expect(createHash('sha256').update(apk).digest('hex')).toBe(sha256)
  })

  it('only exposes the verified public repository and Windows release', () => {
    expect(projects.filter((project) => project.repo).map((project) => [project.id, project.repo])).toEqual([
      ['lite-pdf', 'LitePDF'],
    ])
    const externalLinks = projects.flatMap((project) => [project.live, project.download?.href])
      .filter((href): href is string => !!href && !href.startsWith('/'))
    expect(externalLinks).toEqual([
      'https://github.com/nurbijoy/LitePDF/releases/download/v1.1.0/LitePDF-1.1.0-setup.exe',
    ])
    const litePdf = projects.find((project) => project.id === 'lite-pdf')!
    expect(litePdf.download?.label).toBe('Download for Windows')
    expect(litePdf.download?.version).toBe('v1.1.0')
  })

  it('contains no sample cards or legacy placeholder products', () => {
    const copy = JSON.stringify(projects)
    expect(copy).not.toMatch(/\bsample\b|vaultline|ledger lens|packet lens|cipher lab|sentinel-ml|trace atlas/i)
  })
})
