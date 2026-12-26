import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, m, useInView, useReducedMotion } from 'motion/react'
import { BookOpen, Code2, Download, Users } from 'lucide-react'
import { useLang } from '../hooks'
import { Reveal, Section } from '../components/ui'
import { skills } from '../data/profile'
import projects from '../data/projects.json'
const all = skills.flatMap((s) => s[1])
const skillNeeds = [
  {
    title: 'needDashboard',
    technologies: ['React', 'Material UI'],
    projectSlugs: ['initiative-system', 'dashboard']
  },
  {
    title: 'needLanding',
    technologies: ['React', 'Tailwind CSS'],
    projectSlugs: ['rawasi', 'ocean']
  },
  {
    title: 'needStorefront',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    projectSlugs: ['al-hallaj-sweets', 'snapaholic']
  },
  { title: 'needTrainer', technologies: ['JavaScript', 'React'], offer: 'trainerOffer' }
]
function Counter({ value, calm }) {
  const ref = useRef(null),
    visible = useInView(ref, { once: true, amount: 0.6 }),
    [count, setCount] = useState(calm ? value : 0)
  useEffect(() => {
    if (!visible) return
    if (calm) {
      setCount(value)
      return
    }
    setCount(0)
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (latest) => setCount(Math.round(latest))
    })
    return () => controls.stop()
  }, [visible, value, calm])
  return (
    <strong ref={ref} className="block text-xl md:text-2xl text-ink">
      +{count}
    </strong>
  )
}
function spot(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', e.clientX - r.left + 'px')
  e.currentTarget.style.setProperty('--y', e.clientY - r.top + 'px')
}
export function Hero() {
  const { lang, t } = useLang(),
    calm = useReducedMotion()
  return (
    <>
      <m.div
        onPointerMove={spot}
        className="spot py-16 md:py-28 grid md:grid-cols-[1fr_auto] gap-10 items-center"
        initial={calm ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: calm ? 0 : 0.6 }}
      >
        <div>
          <p className="glass inline-block px-4 py-2 mb-6 text-sm">
            {t('name')}
            {lang === 'ar' ? '، ' : ', '}
            {t('role')}
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.15]">
            {t('headline')
              .trim()
              .split(/\s+/)
              .map((w, i) => (
                <Fragment key={lang + i}>
                  <m.span
                    className="grad inline-block pt-2 pb-1"
                    initial={calm ? false : { y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    {w}
                  </m.span>{' '}
                </Fragment>
              ))}
          </h1>
          <p className="mt-6 text-lg text-mute max-w-xl">{t('intro')}</p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Link className="btn btn-main" to={`/${lang}#projects`}>
              {t('see')}
            </Link>
            <Link className="btn" to={`/${lang}#contact`}>
              {t('contact')}
            </Link>
            <a className="btn" href="/Odai_Samara_Frontend_CV.pdf" download>
              <Download size={16} />
              {t('downloadCV')}
            </a>
          </div>
        </div>
        <div className="profile-orbit justify-self-center">
          <m.div
            className="profile-badge profile-badge-left"
            initial={{ opacity: 0, y: 24, x: -12 }}
            animate={{ opacity: 1, y: [0, -7, 0], x: 0 }}
            transition={{
              opacity: { duration: 0.5 },
              y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
              x: { duration: 0.5 },
              delay: 0.15
            }}
          >
            <span>{t('profileProjectsLabel')}</span>
            <strong>{t('profileProjects')}</strong>
          </m.div>
          <div className="profile-image">
            <img
              src="/img/odai.webp"
              width="288"
              height="288"
              alt={t('name')}
              fetchPriority="high"
            />
          </div>
          <m.div
            className="profile-badge profile-badge-right"
            initial={{ opacity: 0, y: -24, x: 12 }}
            animate={{ opacity: 1, y: [0, 7, 0], x: 0 }}
            transition={{
              opacity: { duration: 0.5 },
              y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
              x: { duration: 0.5 },
              delay: 0.3
            }}
          >
            <span>{t('profileExperienceLabel')}</span>
            <strong>{t('profileExperience')}</strong>
          </m.div>
        </div>
      </m.div>
      <div className="marquee py-4" aria-hidden="true">
        <div>
          {[...all, ...all].map((s, i) => (
            <span key={i} className="px-6 text-2xl font-extrabold text-mute whitespace-nowrap">
              {s}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
export function About() {
  const { t } = useLang(),
    calm = useReducedMotion()
  const stats = [
    { icon: BookOpen, value: 5, label: t('aboutTrainingLabel') },
    { icon: Users, value: 100, label: t('aboutSessionsLabel') },
    { icon: Code2, value: 15, label: t('aboutProjectsCountLabel') }
  ]
  return (
    <Section id="about" title={t('about')}>
      <div className="grid md:grid-cols-[minmax(0,1fr)_22rem] lg:grid-cols-[minmax(0,1fr)_26rem] gap-8 items-center">
        <div className="space-y-5">
          {[t('aboutText'), t('aboutText2'), t('aboutText3')].map((text, i) => (
            <Reveal
              as="p"
              key={i}
              delay={i * 0.08}
              className="glass p-5 md:p-6 text-base md:text-lg leading-8 text-mute"
            >
              {text}
            </Reveal>
          ))}
          <div className="grid grid-cols-3 gap-3">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <Reveal key={label} delay={i * 0.08} className="glass px-3 py-5 text-center">
                <Icon className="mx-auto mb-2 text-cyan" size={25} />
                <Counter value={value} calm={calm} />
                <span className="mt-1 block text-xs md:text-sm text-mute">{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="hidden md:flex justify-center">
          <img
            src="/img/about.webp"
            alt={t('name')}
            width="384"
            height="512"
            loading="lazy"
            className="w-72 lg:w-96 h-auto rounded-2xl object-cover shadow-xl"
          />
        </Reveal>
      </div>
    </Section>
  )
}
export function Skills() {
  const { lang, t, pick } = useLang()
  return (
    <Section id="skills" title={t('skills')}>
      <div className="mb-6">
        <h3 className="text-2xl md:text-3xl font-extrabold text-blue">{t('skillNeedsTitle')}</h3>
        <p className="mt-2 text-mute">{t('skillNeedsSubtitle')}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {skillNeeds.map(({ title, technologies, projectSlugs, offer }, i) => (
          <Reveal as="article" key={title} delay={i * 0.08} className="skill-need-card">
            <h4 className="text-2xl font-extrabold text-blue mb-4">{t(title)}</h4>
            <div className="flex flex-wrap gap-2 mb-3" dir="ltr">
              {technologies.map((technology) => (
                <span key={technology} className="skill-tech">
                  {technology}
                </span>
              ))}
            </div>
            <p className="text-mute">
              <strong className="font-bold text-ink">{t('skillExamples')} </strong>
              {offer
                ? t(offer)
                : projectSlugs.map((slug, index) => {
                    const project = projects.find((item) => item.slug === slug)
                    return (
                      <span key={slug}>
                        {index > 0 && '، '}
                        <Link to={`/${lang}/projects/${slug}`} className="skill-project-link">
                          {pick(project.title)}
                        </Link>
                      </span>
                    )
                  })}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
