import { Link, useParams } from 'react-router-dom'
import projects from '../data/projects.json'
import projectDetails from '../data/projectDetails'
import { useLang, useTitle } from '../hooks'
import { DemoAccount, ProjectLinks, Reveal } from '../components/ui'
import NotFound from './NotFound'
export default function Project() {
  const { slug } = useParams(),
    { lang, t, pick } = useLang(),
    p = projects.find((x) => x.slug === slug)
  useTitle(`${p ? pick(p.title) : '404'} | ${t('name')}`)
  if (!p) return <NotFound />
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: pick(p.title),
    description: pick(p.text),
    inLanguage: lang,
    keywords: p.stack.join(', '),
    author: { '@type': 'Person', name: 'Odai Samara' },
    url: p.live || p.github
  }
  return (
    <Reveal as="article" className="py-12 grid gap-5">
      <Link to={`/${lang}#projects`} className="underline">
        {t('back')}
      </Link>
      <h1 className="text-4xl font-extrabold">{pick(p.title)}</h1>
      <p className="text-lg text-mute max-w-3xl">{pick(p.text)}</p>
      <p dir="ltr" className="text-cyan text-start">
        {p.stack.join(', ')}
      </p>
      <DemoAccount account={p.demo} />
      <ProjectLinks p={p} />
      <Reveal
        as="img"
        src={`/img/${p.slug}.webp`}
        width={p.w}
        height={p.h}
        alt={pick(p.title)}
        className="glass w-full h-auto"
      />
      <section aria-labelledby="project-details-heading" className="grid gap-4">
        <h2 id="project-details-heading" className="text-2xl font-extrabold">
          {t('projectDetails')}
        </h2>
        <ul className="grid md:grid-cols-2 gap-3">
          {projectDetails[p.slug][lang].map((detail, i) => (
            <Reveal as="li" key={i} delay={i * 0.08} className="glass p-5 leading-8 text-mute">
              {detail}
            </Reveal>
          ))}
        </ul>
      </section>
      <script type="application/ld+json">{JSON.stringify(ld)}</script>
    </Reveal>
  )
}
