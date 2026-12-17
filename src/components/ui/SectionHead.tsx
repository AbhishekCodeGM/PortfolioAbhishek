interface SectionHeadProps {
  index: string
  label: string
  note?: string
}

export function SectionHead({ index, label, note }: SectionHeadProps) {
  return (
    <header className="sec-head">
      <span className="sec-head__label mono">
        <span className="sec-head__index">({index})</span>
        {label}
      </span>
      {note ? <span className="sec-head__note mono">{note}</span> : null}
    </header>
  )
}
