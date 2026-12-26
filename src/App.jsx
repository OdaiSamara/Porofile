import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'motion/react'
import i18n from './translations/i18n'
import { LangContext } from './context/LangContext'
import { useStore } from './store/useStore'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
const Project = lazy(() => import('./pages/Project'))
function Localized() {
  const { lang } = useParams(),
    { hash, pathname } = useLocation(),
    valid = ['en', 'ar'].includes(lang),
    l = valid ? lang : 'en'
  useEffect(() => {
    if (i18n.language !== l) i18n.changeLanguage(l)
  }, [l])
  useEffect(() => {
    document.documentElement.lang = l
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
  }, [l])
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    el ? el.scrollIntoView() : window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <LangContext.Provider value={l}>
      <Layout>
        <Suspense fallback={<p className="py-32">…</p>}>
          <Routes>
            <Route index element={valid ? <Home /> : <NotFound />} />
            <Route path="projects/:slug" element={<Project />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </LangContext.Provider>
  )
}
export default function App() {
  const theme = useStore((s) => s.theme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  return (
    <LazyMotion features={domAnimation}>
      <Routes>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path="/:lang/*" element={<Localized />} />
      </Routes>
    </LazyMotion>
  )
}
