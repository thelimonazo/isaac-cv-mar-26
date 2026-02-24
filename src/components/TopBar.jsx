import { useNavigate, useParams } from 'react-router-dom'
import { HiOutlineLanguage } from "react-icons/hi2";
import { FiPrinter } from "react-icons/fi";

/**
 * TopBar – UI controls (language switcher + print).
 * Hidden on print via CSS.
 */
export default function TopBar() {
  const { lang } = useParams()
  const navigate = useNavigate()

  const isEn = lang === 'en'
  const isEs = lang === 'es'

  function switchLang(target) {
    navigate(`/${target}`, { replace: true })
  }

  function handlePrint() {
    window.print()
  }

  return (
    <nav className="top-bar" aria-label="CV controls">
      {/* Language switcher */}
      <span aria-hidden="true" style={{ fontSize: '1.1rem', marginRight: '0.25rem' }}>
        <HiOutlineLanguage /> 
      </span>

      <button
        className={`btn${isEn ? ' btn--active' : ''}`}
        onClick={() => switchLang('en')}
        aria-pressed={isEn}
        aria-label="Switch to English"
        lang="en"
      >
        EN
      </button>

      <button
        className={`btn${isEs ? ' btn--active' : ''}`}
        onClick={() => switchLang('es')}
        aria-pressed={isEs}
        aria-label="Cambiar a Español"
        lang="es"
      >
        ES
      </button>

      {/* Divider */}
      <span style={{ width: '1px', height: '1.2rem', background: '#ddd', display: 'inline-block' }} aria-hidden="true" />

      {/* Print button */}
      <button
        className="btn"
        onClick={handlePrint}
        aria-label="Print CV"
      >
        <FiPrinter /> Print CV
      </button>
    </nav>
  )
}
