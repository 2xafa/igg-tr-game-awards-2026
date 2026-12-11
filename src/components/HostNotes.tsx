interface HostNotesProps {
  items: string[]
  transition?: string
}

export function HostNotes({ items, transition }: HostNotesProps) {
  return (
    <aside className="host-notes" aria-label="Sunucu notları">
      <div className="host-notes-head">
        <span className="host-notes-label">Sunucu notları</span>
        <span className="host-notes-hint">N ile aç / kapat</span>
      </div>
      <ul className="host-notes-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {transition ? (
        <p className="host-transition">
          <span>Geçiş cümlesi</span>
          {transition}
        </p>
      ) : null}
    </aside>
  )
}
