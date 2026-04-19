import { useEffect } from 'react'

interface HeadOptions {
  title: string
  description?: string
  image?: string
  url?: string
}

export function useDocumentHead({ title, description, image, url }: HeadOptions) {
  useEffect(() => {
    document.title = title

    const setMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('property', property)
        document.head.appendChild(el)
      }
      el.content = content
    }

    const setNameMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.content = content
    }

    setMeta('og:title', title)
    setNameMeta('twitter:title', title)

    if (description) {
      setNameMeta('description', description)
      setMeta('og:description', description)
      setNameMeta('twitter:description', description)
    }

    if (image) {
      setMeta('og:image', image)
      setNameMeta('twitter:image', image)
    }

    if (url) {
      setMeta('og:url', url)
    }

    setMeta('og:type', 'website')
    setNameMeta('twitter:card', 'summary_large_image')
  }, [title, description, image, url])
}
