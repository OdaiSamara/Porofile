import { useMemo, useState } from 'react'
import projects from '../data/projects.json'
import { useStore } from '../store/useStore'
import { useLang } from '../hooks'
import { Section, Card } from '../components/ui'
export default function Projects() {
  const { t } = useLang(),
    { filter, setFilter } = useStore(),
    [more, setMore] = useState(false)
  const counts = useMemo(
    () =>
      projects.reduce((a, p) => ({ ...a, [p.cat]: (a[p.cat] || 0) + 1 }), { all: projects.length }),
    []
  )
  const shown = useMemo(
    () => projects.filter((p) => (filter === 'all' ? !p.featured : p.cat === filter)),
    [filter]
  )
  return (
    <Section id="projects" title={t('projects')}>
      {filter === 'all' && (
        <div className="stack mb-8">
          {projects
            .filter((p) => p.featured)
            .map((p, i) => (
              <div key={p.slug} className="lg:sticky mb-6" style={{ top: `${5 + i * 1.5}rem` }}>
                <Card p={p} big />
              </div>
            ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2 mb-6">
        {['all', 'react', 'web', 'game'].map((k) => (
          <button
            key={k}
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
            className={`btn ${filter === k ? 'btn-main' : ''}`}
          >
            {t(k)} ({counts[k]})
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {(more ? shown : shown.slice(0, 6)).map((p) => (
          <div key={p.slug} className="tilt grid">
            <Card p={p} />
          </div>
        ))}
      </div>
      {shown.length > 6 && (
        <button
          className="btn mt-6 mx-auto flex"
          aria-expanded={more}
          onClick={() => setMore(!more)}
        >
          {t(more ? 'showLess' : 'showMore')}
        </button>
      )}
    </Section>
  )
}
