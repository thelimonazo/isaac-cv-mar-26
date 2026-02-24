import { useState, useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import TopBar from './TopBar.jsx'

const SUPPORTED_LANGS = ['en', 'es']

const FILE_MAP = {
  en: '/CVENG.md',
  es: '/CVESP.md',
}

const PERSON_NAME = 'Isaac Limón González'
const PERSON_TITLE = {
  en: 'Senior Back-end Developer',
  es: 'Desarrollador Back-end Senior',
}

/**
 * Custom renderers for react-markdown.
 * Maps markdown elements to semantic HTML that is ATS-friendly.
 * - h1 → rendered as a <section> heading (section title)
 * - h2 → sub-heading inside a section (job title / project title)
 * - h3 → tertiary heading (responsibilities, achievements)
 * - p, ul, li, strong, em → standard semantic elements
 */
const components = {
  // h1 in the markdown acts as a CV section title
  h1({ children }) {
    return <h2 className="cv-section-title">{children}</h2>
  },
  // h2 in the markdown acts as a job/project entry title
  h2({ children }) {
    return <h3 className="cv-entry-title">{children}</h3>
  },
  // h3 in the markdown acts as a sub-label (responsibilities, achievements)
  h3({ children }) {
    return <h4 className="cv-entry-label">{children}</h4>
  },
  p({ children }) {
    return <p>{children}</p>
  },
  ul({ children }) {
    return <ul>{children}</ul>
  },
  li({ children }) {
    return <li>{children}</li>
  },
  strong({ children }) {
    return <strong>{children}</strong>
  },
  em({ children }) {
    return <em>{children}</em>
  },
}

export default function CVPage() {
  const { lang } = useParams()
  const [markdown, setMarkdown] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Redirect unknown lang params to /en
  if (!SUPPORTED_LANGS.includes(lang)) {
    return <Navigate to="/en" replace />
  }

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(FILE_MAP[lang])
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load CV (${res.status})`)
        return res.text()
      })
      .then((text) => {
        setMarkdown(text)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [lang])

  // Update <html lang> attribute to match current language
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div className="app-wrapper">
      <TopBar />

      <main id="main-content">
        {loading && (
          <div className="cv-loading" role="status" aria-live="polite">
            Loading CV…
          </div>
        )}

        {error && (
          <div className="cv-error" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <article className="cv-document" lang={lang}>
            {/* CV Header – name + title always visible */}
            <header className="cv-header">
              <h1 className="cv-name">{PERSON_NAME}</h1>
              <p className="cv-title">{PERSON_TITLE[lang]}</p>
              <p className="cv-contact">
                Ciudad de México, México
                 |
                <a href="tel:+525524347219">55 2434 7219</a>
                 |
                <a href="mailto:limonazzzo@gmail.com">limonazzzo@gmail.com</a>
                 |
                <a class="linkedin" target="_blank" href="https://www.linkedin.com/in/thelimonazo">
                    LinkedIn
                </a>
              </p>
            </header>

            {/* CV Body – rendered from markdown */}
            <div className="cv-content">
              <ReactMarkdown components={components}>
                {markdown}
              </ReactMarkdown>
            </div>
          </article>
        )}
      </main>
    </div>
  )
}
