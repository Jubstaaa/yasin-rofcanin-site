import type { Metadata } from 'next'

import { OG_IMAGE, SITE_NAME } from './site'

interface PageMetadataInput {
    description: string
    openGraphDescription: string
    openGraphTitle?: string
    path: string
    title: string
}

export function pageMetadata(input: PageMetadataInput): Metadata {
    return {
        alternates: { canonical: input.path },
        description: input.description,
        openGraph: {
            description: input.openGraphDescription,
            images: [OG_IMAGE],
            title: input.openGraphTitle ?? `${input.title} - ${SITE_NAME}`,
            url: input.path,
        },
        title: input.title,
    }
}
