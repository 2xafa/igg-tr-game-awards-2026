import { Logo, MenuIcon, NotesIcon } from './Shapes'

interface HeaderProps {
  clock: string
  notesOpen: boolean
  scrolled: boolean
  onAgenda: () => void
  onNotes: () => void
}

export function Header({ clock, notesOpen, scrolled, onAgenda, onNotes }: HeaderProps) {
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="brand" href="#acilis" aria-label="Başa dön">
        <Logo />
        <span className="brand-rule" aria-hidden="true" />
        <span className="brand-context">TGA 2026 / Değerlendirme</span>
      </a>

      <div className="header-center" aria-hidden="true">
        <span className="live-chip">
          <span className="live-dot" />
          Canlı
        </span>
        <span className="header-center-text">The Game Awards 2026 · Türkiye</span>
      </div>

      <div className="header-actions">
        <span className="header-clock">
          <span>İST</span>
          {clock}
        </span>
        <button
          type="button"
          className="header-button"
          onClick={onAgenda}
          title="Yayın akışı (R)"
        >
          <MenuIcon />
          <span>Rundown</span>
          <kbd>R</kbd>
        </button>
        <button
          type="button"
          className={`header-button header-notes ${notesOpen ? 'is-active' : ''}`}
          onClick={onNotes}
          aria-pressed={notesOpen}
          title="Sunucu notları (N)"
        >
          <NotesIcon />
          <span>Notlar</span>
          <kbd>N</kbd>
        </button>
      </div>
    </header>
  )
}
