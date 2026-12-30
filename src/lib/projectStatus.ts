import type { ProjectStatus, ScopeStage } from '@/types/portfolio'

export const projectStatusMeta: Record<
  ProjectStatus,
  { variant: 'brand' | 'dark' | 'outline'; dotClass: string }
> = {
  Developing: {
    variant: 'brand',
    dotClass: 'bg-brand-600',
  },
  Deployed: {
    variant: 'dark',
    dotClass: 'bg-emerald-400',
  },
  Prototype: {
    variant: 'outline',
    dotClass: 'bg-ink-subtle',
  },
}

export const scopeStageMeta: Record<
  ScopeStage,
  { variant: 'dark' | 'brand' | 'outline'; dotClass: string }
> = {
  Implemented: {
    variant: 'dark',
    dotClass: 'bg-emerald-400',
  },
  Experimental: {
    variant: 'brand',
    dotClass: 'bg-brand-600',
  },
  Proposed: {
    variant: 'outline',
    dotClass: 'bg-ink-subtle',
  },
}
