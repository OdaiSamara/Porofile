import { useContext, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { LangContext } from '../context/LangContext'
export function useLang() {
  const lang = useContext(LangContext)
  const { t } = useTranslation()
  return { lang, t, pick: (o) => o[lang] }
}
export function useTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}
