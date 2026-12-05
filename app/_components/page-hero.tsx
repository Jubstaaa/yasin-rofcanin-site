import type { StaticImageData } from 'next/image'
import type React from 'react'

import Image from 'next/image'

import pageHero from '@/lib/content/assets/page-hero.webp'

interface PageHeroProps {
    children?: React.ReactNode
    description?: string
    image?: StaticImageData
    title: string
}

const PageHero: React.FC<PageHeroProps> = ({
    children,
    description,
    image = pageHero,
    title,
}) => (
    <div className="w-full min-h-[350px] md:min-h-[400px] relative flex items-center justify-center overflow-hidden">
        <Image
            alt=""
            className="object-cover object-center"
            fetchPriority="high"
            fill
            preload
            sizes="100vw"
            src={image}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                {title}
            </h1>
            {description && (
                <p className="text-white text-lg md:text-xl drop-shadow">
                    {description}
                </p>
            )}
            {children}
        </div>
    </div>
)

export default PageHero
