import React from 'react'

import Hero from '@/app/about-me/_components/hero'
import Teachings from '@/app/about-me/_components/teachings'
import Visitings from '@/app/about-me/_components/visitings'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
    description:
        'Learn more about Yasin Rofcanin, Professor of Organisational Behaviour at University of Bath. Research interests in flexible work practices, employee behaviours, and work-family enrichment.',
    openGraphDescription:
        'Learn more about Yasin Rofcanin, Professor of Organisational Behaviour at University of Bath.',
    path: '/about-me',
    title: 'About Me',
})

function page() {
    return (
        <>
            <Hero />
            <Visitings />
            <Teachings />
        </>
    )
}

export default page
