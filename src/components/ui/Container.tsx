import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type ContainerSize = 'narrow' | 'default' | 'wide'
export type ContainerElement = 'div' | 'section' | 'main' | 'header' | 'footer' | 'article'

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ContainerElement
  size?: ContainerSize
  children: ReactNode
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: 'max-w-(--container-narrow)',
  default: 'max-w-(--container-max)',
  wide: 'max-w-(--container-wide)',
}

export function Container({
  as: Component = 'div',
  size = 'default',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-5 sm:px-6 lg:px-8',
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
