import { createClient } from "@sanity/client"

export type SanityNewsItem = {
  _id: string
  title: string
  excerpt?: string
  slug?: { current: string }
  publishedAt?: string
}

export const useSanityContent = () => {
  const config = useRuntimeConfig()

  const client = createClient({
    projectId: config.public.sanityProjectId || "your-project-id",
    dataset: config.public.sanityDataset || "production",
    apiVersion: config.public.sanityApiVersion || "2026-07-01",
    useCdn: true
  })

  const fetchNews = async () => {
    if (!config.public.sanityProjectId) {
      return [] as SanityNewsItem[]
    }

    return await client.fetch<SanityNewsItem[]>(`
      *[_type == "news"] | order(publishedAt desc)[0...6] {
        _id,
        title,
        excerpt,
        slug,
        publishedAt
      }
    `)
  }

  return {
    client,
    fetchNews
  }
}
