import { Link } from 'react-router-dom'
import { m, useReducedMotion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { useLang } from '../hooks'
const revealElements = {
  div: m.div,
  article: m.article,
  li: m.li,
  img: m.img,
  p: m.p,
  form: m.form,
  h2: m.h2
}
export function Reveal({ as = 'div', children, className, delay = 0, ...props }) {
  const calm = useReducedMotion(),
    Element = revealElements[as] || m.div
  return (
    <Element
      {...props}
      className={className}
      initial={calm ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: calm ? 0 : 0.38, delay: calm ? 0 : delay }}
    >
      {children}
    </Element>
  )
}
export function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={id + '-h'} className="py-16">
      <Reveal as="h2" id={id + '-h'} className="text-3xl font-extrabold mb-8">
        {title}
      </Reveal>
      {children}
    </section>
  )
}
export function ProjectLinks({ p }) {
  const { t } = useLang()
  return (
    <div className="flex flex-wrap gap-2">
      {p.live && (
        <a className="btn btn-main" href={p.live} target="_blank" rel="noreferrer">
          <ExternalLink size={16} />
          {t(p.login ? 'login' : 'live')}
        </a>
      )}
      {p.github && (
        <a className="btn" href={p.github} target="_blank" rel="noreferrer" dir="ltr">
          GitHub
        </a>
      )}
    </div>
  )
}
export function DemoAccount({ account }) {
  const { t } = useLang()
  return (
    account && (
      <dl className="glass p-4 text-sm grid gap-1 justify-self-start">
        <dt className="font-bold">{t('demoAccount')}</dt>
        <dd>
          {t('email')}:{' '}
          <code dir="ltr" className="select-all break-all">
            {account.email}
          </code>
        </dd>
        <dd>
          {t('password')}:{' '}
          <code dir="ltr" className="select-all">
            {account.password}
          </code>
        </dd>
      </dl>
    )
  )
}
export function Card({ p, big }) {
  const { lang, t, pick } = useLang()
  return (
    <Reveal
      as="article"
      className={`glass overflow-hidden flex flex-col ${big ? 'lg:flex-row' : ''}`}
    >
      <img
        src={`/img/${p.slug}.webp`}
        width={p.w}
        height={p.h}
        alt={pick(p.title)}
        loading="lazy"
        className={`object-cover object-top aspect-video h-auto ${big ? 'lg:w-3/5' : 'w-full'}`}
      />
      <div className="p-5 flex flex-col gap-3 flex-1 justify-center">
        <h3 className="text-xl font-bold">
          <Link to={`/${lang}/projects/${p.slug}`} className="hover:text-cyan">
            {pick(p.title)}
          </Link>
        </h3>
        <p className="text-mute">{pick(p.text)}</p>
        <p dir="ltr" className="text-sm text-cyan text-start">
          {p.stack.join(', ')}
        </p>
        <Link className="underline underline-offset-4" to={`/${lang}/projects/${p.slug}`}>
          {t('details')}
        </Link>
        <DemoAccount account={p.demo} />
        <ProjectLinks p={p} />
      </div>
    </Reveal>
  )
}
