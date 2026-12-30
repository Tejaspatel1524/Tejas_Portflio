import { useEffect } from 'react'

export interface PageMetaOptions {
  title: string
  description: string
  robots?: string
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function removeMetaTag(attribute: 'name' | 'property', key: string): void {
  document.head
    .querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
    ?.remove()
}

/**
 * Updates document title and key meta/social tags in place on client-side route changes.
 * Queries existing tags before creating them so duplicate meta tags are never added.
 */
export function usePageMeta({ title, description, robots }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title

    upsertMetaTag('name', 'description', description)
    upsertMetaTag('property', 'og:title', title)
    upsertMetaTag('property', 'og:description', description)
    upsertMetaTag('name', 'twitter:title', title)
    upsertMetaTag('name', 'twitter:description', description)

    if (robots) {
      upsertMetaTag('name', 'robots', robots)
    } else {
      removeMetaTag('name', 'robots')
    }
  }, [title, description, robots])
}
