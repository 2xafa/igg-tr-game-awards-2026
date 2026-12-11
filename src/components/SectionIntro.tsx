import type { ReactNode } from 'react'
import type { Accent } from '../data/show'

interface SectionIntroProps {
  id: string
  no: string
  kicker: string
  title: string
  start: string
  duration: number
  accent: Accent
  description?: string
  aside?: ReactNode
  titleLang?: 'tr' | 'en'
}

export function SectionIntro({
  id,
  no,
  kicker,
  title,
  start,
  duration,
  accent,
  description,
  aside,
  titleLang = 'tr',
}: SectionIntroProps) {
  return (
    <header className={`section-intro accent-${accent}`} data-no={no}>
      <div className="section-meta">
        <span className="section-no">{no} / 19</span>
        <span className="section-kicker">{kicker}</span>
        <span className="section-time">
          {start} <span aria-hidden="true">·</span> {duration} dk
        </span>
      </div>

      <div className="section-title-row">
        <h2 id={`${id}-title`} className="section-title" lang={titleLang}>
          {title}
        </h2>
        {aside ? <div className="section-aside">{aside}</div> : null}
      </div>

      {description ? <p className="section-description">{description}</p> : null}
      <div className="section-rule" aria-hidden="true">
        <span />
      </div>
    </header>
  )
}
