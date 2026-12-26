type DisplayTextProps = {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export function DisplayText({
  text,
  className = '',
  as: Tag = 'span',
}: DisplayTextProps) {
  const parts = text.split(/(\s*[|·]\s*)/)

  return (
    <Tag className={`display ${className}`.trim()}>
      {parts.map((part, index) => {
        if (/^[|·]$/.test(part.trim()) || part.includes('|') || part.includes('·')) {
          return (
            <span key={`${part}-${index}`} className="sep">
              {' '}
              {part.trim()}{' '}
            </span>
          )
        }
        return <span key={`${part}-${index}`}>{part}</span>
      })}
    </Tag>
  )
}
