import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import projects from '../src/data/projects.json'
import details from '../src/data/projectDetails'
import { jobs } from '../src/data/profile'
import i18n from '../src/translations/i18n'

describe('content integrity', () => {
  it('has both languages and details for every project', () => {
    for (const p of projects) {
      for (const lang of ['en', 'ar']) {
        expect(p.title[lang]).toBeTruthy()
        expect(p.text[lang]).toBeTruthy()
        expect(details[p.slug][lang].length).toBeGreaterThan(0)
      }
    }
  })

  it('has matching translation keys', () => {
    const keys = (lang) => Object.keys(i18n.getResourceBundle(lang, 'translation'))
    expect(keys('ar')).toEqual(keys('en'))
  })

  it('defines every translation key used in the code', () => {
    const code = readdirSync('src', { recursive: true })
      .filter((file) => file.endsWith('.jsx'))
      .map((file) => readFileSync(`src/${file}`, 'utf8'))
      .join('\n')
    const used = [...code.matchAll(/(?:\bt\(|label: t\(|title: |offer: )'(\w+)'/g)].map((m) => m[1])
    for (const key of used) expect(i18n.exists(key), key).toBe(true)
  })

  it('localizes job dates in Arabic', () => {
    for (const job of jobs) {
      if (!job.when) continue
      expect(job.when.en).toBeTruthy()
      expect(job.when.ar).toBeTruthy()
      expect(job.when.ar).not.toMatch(/\b(Present|Oct|Dec|Sep)\b/)
    }
  })
})
