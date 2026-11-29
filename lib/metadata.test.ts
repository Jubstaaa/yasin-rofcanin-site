import { describe, expect, it } from 'vitest'

import { pageMetadata } from './metadata'
import { OG_IMAGE } from './site'

const input = {
    description: 'Long description',
    openGraphDescription: 'Short description',
    path: '/publications',
    title: 'Publications',
}

describe('pageMetadata', () => {
    it('uses the path as canonical and open graph url', () => {
        const metadata = pageMetadata(input)
        expect(metadata.alternates?.canonical).toBe('/publications')
        expect(metadata.openGraph?.url).toBe('/publications')
    })

    it('derives the open graph title from the page title', () => {
        expect(pageMetadata(input).openGraph?.title).toBe(
            'Publications - Yasin Rofcanin'
        )
    })

    it('lets a page override the open graph title', () => {
        const metadata = pageMetadata({ ...input, openGraphTitle: 'Custom' })
        expect(metadata.openGraph?.title).toBe('Custom')
    })

    it('shares the default open graph image and carries no keywords', () => {
        const metadata = pageMetadata(input)
        expect(metadata.openGraph?.images).toEqual([OG_IMAGE])
        expect(metadata.keywords).toBeUndefined()
    })
})
