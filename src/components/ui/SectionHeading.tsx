import { cn } from '@/lib/cn'

export type HeadingLevel = 'h1' | 'h2' | 'h3'
export type HeadingAlign = 'left' | 'center'

export interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  as?: HeadingLevel
  align?: HeadingAlign
  className?: string
}

const titleSizeClasses: Record<HeadingLevel, string> = {
  h1: 'text-(--text-display-lg) font-bold leading-[1.1] tracking-tight',
  h2: 'text-(--text-heading-md) font-bold leading-[1.2] tracking-tight',
  h3: 'text-xl sm:text-2xl font-semibold leading-[1.25] tracking-tight',
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  as: HeadingTag = 'h2',
  align = 'left',
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        isCentered && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-(--text-label-mono) font-semibold tracking-[0.14em] text-brand-700 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <HeadingTag
        id={id}
        className={cn('font-display text-ink-primary', titleSizeClasses[HeadingTag])}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            'max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg',
            isCentered && 'mx-auto',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
