import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { useLang } from '../hooks'
import { Reveal, Section } from '../components/ui'
import { jobs, education } from '../data/profile'
function Timeline({ items }) {
  const { pick } = useLang()
  return (
    <ol className="resume-timeline">
      {items.map((job) => (
        <li key={job.role.en} className="resume-entry">
          <div className="resume-entry-head">
            <h4 className="font-bold">{pick(job.role)}</h4>
            {job.when && (
              <span className="resume-date" dir="auto">
                {pick(job.when)}
              </span>
            )}
          </div>
          <p className="text-sm text-mute mt-2">{pick(job.org)}</p>
        </li>
      ))}
    </ol>
  )
}
export default function Experience() {
  const { lang, t, pick } = useLang()
  return (
    <Section id="experience" title={t('experience')}>
      <div className="grid lg:grid-cols-2 gap-8" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <section aria-labelledby="work-history-title" className="resume-column">
          <h3 id="work-history-title" className="resume-heading">
            <span className="resume-heading-icon">
              <BriefcaseBusiness size={19} />
            </span>
            {t('workHistory')}
          </h3>
          <Timeline items={jobs.filter((job) => job.tech)} />
          <details className="mt-4">
            <summary className="btn mb-4">{t('otherWork')}</summary>
            <Timeline items={jobs.filter((job) => !job.tech)} />
          </details>
        </section>
        <section id="education" aria-labelledby="education-history-title" className="resume-column">
          <h3 id="education-history-title" className="resume-heading">
            <span className="resume-heading-icon resume-heading-icon-alt">
              <GraduationCap size={19} />
            </span>
            {t('education')}
          </h3>
          <ul className="resume-timeline">
            {education.map((item, i) => (
              <Reveal
                as="li"
                key={item.en}
                delay={(i % 4) * 0.06}
                className="resume-entry resume-education"
              >
                {pick(item)}
              </Reveal>
            ))}
          </ul>
        </section>
      </div>
    </Section>
  )
}
