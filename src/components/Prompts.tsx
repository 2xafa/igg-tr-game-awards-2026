interface PromptsProps {
  items: string[]
  meta?: string
}

export function Prompts({ items, meta = '3 soru · 3–4 kişi' }: PromptsProps) {
  return (
    <div className="prompts-block">
      <div className="prompts-head">
        <span>Masadan</span>
        <span>{meta}</span>
      </div>
      <ol className="prompts-list">
        {items.map((prompt, index) => (
          <li key={prompt}>
            <span className="prompt-no">{String(index + 1).padStart(2, '0')}</span>
            <span>{prompt}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
