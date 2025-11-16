// Reusable learning concept component
interface ConceptBoxProps {
  title: string
  description: string
  details: string[]
  color: string
}

export function ConceptBox({ title, description, details, color }: ConceptBoxProps) {
  return (
    <div className="p-6 border border-border rounded-lg hover:border-border/80 transition">
      <h3 className="font-bold text-lg mb-2" style={{ color }}>
        {title}
      </h3>
      <p className="text-foreground/70 text-sm mb-4">{description}</p>
      <ul className="space-y-2">
        {details.map((detail, idx) => (
          <li key={idx} className="text-sm text-foreground/60 flex items-start gap-2">
            <span className="mt-1" style={{ color }}>•</span>
            {detail}
          </li>
        ))}
      </ul>
    </div>
  )
}
