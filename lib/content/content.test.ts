import { describe, expect, it } from 'vitest'

import { blogs } from './blogs'
import { books } from './books'
import { futureOfWorkImages, inviteImages } from './images'
import { keynoteTalks } from './keynote-talks'
import { profile } from './profile'
import { publicationCategories, publications } from './publications'
import { socials } from './socials'
import { teachings } from './teachings'
import { videos } from './videos'
import { visitings } from './visitings'

const collections = {
    blogs,
    books,
    keynoteTalks,
    profile,
    publicationCategories,
    socials,
    teachings,
    videos,
    visitings,
}

function linksIn(value: unknown, path = ''): [string, string][] {
    if (Array.isArray(value)) {
        return value.flatMap((item, index) =>
            linksIn(item, `${path}[${index}]`)
        )
    }
    if (value && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, child]) =>
            key === 'link' || key === 'url'
                ? typeof child === 'string'
                    ? [[`${path}.${key}`, child] as [string, string]]
                    : []
                : linksIn(child, `${path}.${key}`)
        )
    }
    return []
}

describe('content links', () => {
    const links = linksIn(collections)

    it('finds the links to check', () => {
        expect(links.length).toBeGreaterThan(10)
    })

    it.each(links)('%s is an http(s) URL', (_path, link) => {
        expect(['http:', 'https:']).toContain(new URL(link).protocol)
    })
})

describe('content keys', () => {
    it.each([
        ['teachings', teachings.map(item => item.name)],
        ['visitings', visitings.map(item => item.name)],
        ['keynoteTalks', keynoteTalks.map(item => item.name)],
        ['blogs', blogs.map(item => item.name)],
        ['books', books.map(item => item.slug)],
        ['socials', socials.map(item => item.name)],
        ['publicationCategories', publicationCategories.map(c => c.name)],
        ['publications', publications.map(item => item.link)],
    ])('%s are unique so they can be React keys', (_name, keys) => {
        expect(new Set(keys).size).toBe(keys.length)
    })
})

describe('content titles', () => {
    const normalize = (title: string) =>
        title
            .normalize('NFKC')
            .replaceAll('\u2010', '-')
            .replace(/\.$/, '')
            .trim()
            .toLowerCase()

    it('books have distinct titles and links', () => {
        const titles = books.map(book => normalize(book.name))
        expect(new Set(titles).size).toBe(titles.length)
        const links = books.map(book => book.link)
        expect(new Set(links).size).toBe(links.length)
    })

    it('publications have distinct titles', () => {
        const awaitingOwner = new Set([
            'https://psycnet.apa.org/record/2017-24675-001',
        ])
        const titles = publications
            .filter(item => !awaitingOwner.has(item.link))
            .map(item => normalize(item.name))
        expect(new Set(titles).size).toBe(titles.length)
    })
})

describe('content images', () => {
    const images = [
        ...futureOfWorkImages,
        ...inviteImages,
        ...blogs.map(blog => blog.image),
        ...books.flatMap(book => (book.image ? [book.image] : [])),
        profile.image,
    ]

    it('are served from the CDN beta folder', () => {
        for (const image of images)
            expect(image.src).toMatch(
                /^https:\/\/yasinrofcanin\.fra1\.cdn\.digitaloceanspaces\.com\/beta\/[\w-]+\.webp$/
            )
    })
})

describe('blog posts', () => {
    it('are listed', () => {
        expect(blogs.length).toBeGreaterThan(0)
    })

    it('every entry has a name, a description and a publisher', () => {
        for (const blog of blogs) {
            expect(blog.name.trim()).not.toBe('')
            expect(blog.description.trim()).not.toBe('')
            expect(blog.publisher.trim()).not.toBe('')
        }
    })
})
