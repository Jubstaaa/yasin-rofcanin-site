import React from 'react'

import About from '@/app/_components/home/about'
import EditorialRoles from '@/app/_components/home/editorial-roles'
import FutureOfWork from '@/app/_components/home/future-of-work'
import ImageSlider from '@/app/_components/home/image-slider'
import Media from '@/app/_components/home/media'
import Publications from '@/app/_components/home/publications'
import Invite from '@/app/_components/invite'
import { futureOfWorkImages, inviteImages } from '@/lib/content/images'
import { profile } from '@/lib/content/profile'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
    description:
        "Welcome to Yasin Rofcanin's academic website. Professor of Organisational Behaviour at University of Bath, researching flexible work practices, employee behaviours, and work-family enrichment.",
    openGraphDescription:
        "Welcome to Yasin Rofcanin's academic website. Professor of Organisational Behaviour at University of Bath.",
    openGraphTitle: 'Yasin Rofcanin - Professor of Organisational Behaviour',
    path: '/',
    title: 'Home',
})

function page() {
    const user = profile

    const scholarStats = {
        citations: user.scholarCitations || 0,
        hIndex: user.scholarHIndex || 0,
        i10Index: user.scholarI10Index || 0,
    }

    return (
        <>
            <ImageSlider
                user={{
                    firstName: user.firstName,
                    lastName: user.lastName,
                    titles: user.titles,
                }}
            />
            <About scholarStats={scholarStats} />
            <Publications />
            <EditorialRoles />
            <FutureOfWork images={futureOfWorkImages} />
            <Invite href="/keynote-talks" images={inviteImages} />

            <Media />
        </>
    )
}

export default page
