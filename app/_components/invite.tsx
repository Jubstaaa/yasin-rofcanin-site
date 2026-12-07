import Link from 'next/link'
import React from 'react'

import type { Image } from '@/lib/content/image'

import { Button } from '@/components/ui/button'

import ImagePair from './image-pair'

interface InviteProps {
    href: string
    images: Image[]
}

function Invite({ href, images }: InviteProps) {
    return (
        <div className="bg-gray-50 pb-12 md:pb-16 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 container mx-auto pt-12 md:pt-16 lg:pt-24 mt-12 md:mt-16 lg:mt-24 items-center px-4">
                <div className="prose">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium">
                        Let&apos;s Exchange Ideas
                    </h3>

                    <p className="text-sm md:text-base">
                        One of the world&apos;s most prolific and influential
                        psychologists. He has published well over 500 scientific
                        articles and more than 30 books.
                    </p>

                    <Button asChild>
                        <Link href={href}>FIND OUT MORE</Link>
                    </Button>
                </div>

                <ImagePair images={images} />
            </div>
        </div>
    )
}

export default Invite
