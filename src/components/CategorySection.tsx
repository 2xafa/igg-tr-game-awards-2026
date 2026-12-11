import type { CategorySegment } from '../data/show'
import { GameMark, type MarkVariant } from './Shapes'
import { HostNotes } from './HostNotes'
import { Prompts } from './Prompts'
import { SectionIntro } from './SectionIntro'

const marks: Record<string, MarkVariant> = {
  'community-support': 'community',
  mobile: 'mobile',
  multiplayer: 'multiplayer',
  'games-for-impact': 'impact',
  'debut-indie': 'debut',
  independent: 'independent',
  'art-direction': 'art',
  narrative: 'narrative',
  'game-direction': 'direction',
  goty: 'goty',
}

interface CategorySectionProps {
  segment: CategorySegment
  revealed: boolean
  onReveal: () => void
}

export function CategorySection({
  segment,
  revealed,
  onReveal,
}: CategorySectionProps) {
  const mark = marks[segment.id] ?? 'goty'

  return (
    <section
      className={`section category-section accent-${segment.accent}`}
      id={segment.id}
      aria-labelledby={`${segment.id}-title`}
    >
      <SectionIntro
        id={segment.id}
        no={segment.no}
        kicker={segment.kicker}
        title={segment.title}
        start={segment.start}
        duration={segment.duration}
        accent={segment.accent}
        description={segment.description}
        titleLang="en"
        aside={
          <span className="aside-stamp">
            Kategori {segment.order} / 10
            <span className="aside-divider" aria-hidden="true" />
            Kazanan {revealed ? 'açık' : 'gizli'}
          </span>
        }
      />

      <div className="category-grid">
        <div className={`winner-panel ${revealed ? 'is-revealed' : ''}`}>
          <div className="winner-cover" aria-hidden={revealed}>
            <div className="winner-cover-top">
              <span className="chip chip-ink">Kazanan</span>
              <span className="winner-cover-time">{segment.start}</span>
            </div>
            <div className="question-mark" aria-hidden="true">?</div>
            <p className="winner-cover-copy">
              {segment.title} kategorisinin kazananını yayında birlikte açıklayalım.
            </p>
            <button
              type="button"
              className="button button-primary winner-reveal"
              onClick={onReveal}
              tabIndex={revealed ? -1 : 0}
            >
              Kazananı göster
              <kbd>W</kbd>
            </button>
          </div>

          <div className="winner-content" aria-hidden={!revealed}>
            <div className="winner-content-top">
              <span className="chip chip-gold">Kazanan</span>
              <span className="winner-content-category">{segment.title}</span>
            </div>
            <div className="winner-main">
              <div className="winner-text">
                <h3 className="winner-name" lang="en">{segment.winner.title}</h3>
                <p className="winner-studio">{segment.winner.studio}</p>
                <p className="winner-why">{segment.why}</p>
              </div>
              <GameMark variant={mark} />
            </div>
            <div className="winner-content-foot">
              <span>{segment.nominees.length} aday</span>
              <span aria-hidden="true">·</span>
              <span>{segment.title}</span>
              <span aria-hidden="true">·</span>
              <span>{segment.start}</span>
            </div>
          </div>
        </div>

        <div className="nominees-panel">
          <div className="nominees-head">
            <span>Adaylar</span>
            <span className="nominees-count">
              {String(segment.nominees.length).padStart(2, '0')}
            </span>
          </div>
          <ol className="nominees-list">
            {segment.nominees.map((nominee, index) => {
              const isWinner =
                revealed && nominee.title === segment.winner.title
              return (
                <li
                  className={`nominee-row ${isWinner ? 'is-winner' : ''}`}
                  key={`${nominee.title}-${index}`}
                >
                  <span className="nominee-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="nominee-copy">
                    <span className="nominee-title">{nominee.title}</span>
                    <span className="nominee-studio">{nominee.studio}</span>
                  </span>
                  <span className="nominee-mark" aria-hidden="true" />
                  {isWinner ? <span className="nominee-win">Kazanan</span> : null}
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      <Prompts items={segment.prompts} />

      <HostNotes items={segment.notes} transition={segment.transition} />
    </section>
  )
}
