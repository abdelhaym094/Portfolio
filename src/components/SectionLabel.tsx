interface SectionLabelProps {
  text: string
  centered?: boolean
  className?: string
}

export default function SectionLabel({ text, centered = false, className = '' }: SectionLabelProps) {
  return (
    <p
      className={`font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] text-[#64FFDA] mb-6 ${centered ? 'text-center' : ''} ${className}`}
    >
      {text}
    </p>
  )
}
