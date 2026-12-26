import { Link } from 'react-router-dom'
import { useLang } from '../hooks'
export default function NotFound() {
  const { lang, t } = useLang()
  return (
    <div className="py-32 text-center grid gap-4 justify-items-center">
      <h1 className="text-3xl font-bold">{t('notFound')}</h1>
      <Link className="btn btn-main" to={`/${lang}#projects`}>
        {t('back')}
      </Link>
    </div>
  )
}
