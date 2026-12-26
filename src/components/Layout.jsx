import { Link, useLocation } from 'react-router-dom'
import { m, useScroll } from 'motion/react'
import { Languages, Sun, Moon } from 'lucide-react'
import { useStore } from '../store/useStore'
import { useLang } from '../hooks'
import { email } from '../data/profile'
export default function Layout({ children }) {
  const { lang, t } = useLang(),
    { theme, toggleTheme } = useStore(),
    { pathname } = useLocation()
  const other = lang === 'en' ? 'ar' : 'en',
    { scrollYProgress } = useScroll()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">
        {t('skip')}
      </a>
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 inset-x-0 h-1 z-30 bg-pink-500 origin-left rtl:origin-right"
      />
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            to={`/${lang}`}
            className="brand-link flex items-center gap-3 text-lg md:text-xl font-extrabold me-auto"
          >
            <img
              src="/img/logo.png"
              alt=""
              width="64"
              height="64"
              className="h-14 w-14 md:h-16 md:w-16 object-contain"
            />
            {t('name')}
          </Link>
          <div className="order-last w-full md:order-0 md:w-auto flex gap-4 overflow-x-auto text-sm text-mute">
            {['about', 'skills', 'projects', 'experience', 'contact'].map((k) => (
              <Link key={k} to={`/${lang}#${k}`} className="hover:text-ink whitespace-nowrap">
                {t(k)}
              </Link>
            ))}
          </div>
          <Link
            className="btn py-1! px-2! gap-1.5"
            to={pathname.replace(/^\/(en|ar)/, '/' + other)}
            lang={other}
            aria-label={other === 'ar' ? 'العربية' : 'English'}
            title={other === 'ar' ? 'العربية' : 'English'}
          >
            <Languages size={18} />
            <span className="text-xs font-bold">{other.toUpperCase()}</span>
          </Link>
          <button className="btn p-2!" onClick={toggleTheme} aria-label={t('theme')}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </header>
      <main id="main" className="max-w-6xl mx-auto px-4">
        {children}
      </main>
      <footer className="border-t border-line mt-10">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap gap-4 text-mute">
          <span className="me-auto">
            © {new Date().getFullYear()} {t('name')}
          </span>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </footer>
    </>
  )
}
