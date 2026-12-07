'use client'
import type React from 'react'

import { cn } from 'cn'
import Autoplay from 'embla-carousel-autoplay'
import { useEffect, useState } from 'react'

import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'

function MediaSlider({ videos }: { videos: React.ReactNode[] }) {
    const [autoplay] = useState(() =>
        Autoplay({ delay: 5000, stopOnInteraction: false })
    )
    const [api, setApi] = useState<CarouselApi>()
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        if (!api) return
        const onSelect = () => {
            setActiveIndex(api.selectedScrollSnap())
        }
        api.on('select', onSelect)

        return () => {
            api.off('select', onSelect)
        }
    }, [api])

    return (
        <Carousel
            className="w-full"
            opts={{ align: 'start', loop: videos.length > 1 }}
            plugins={[autoplay]}
            setApi={setApi}>
            <CarouselContent className="-ml-[15px] sm:-ml-5 md:-ml-[25px] lg:-ml-[30px]">
                {videos.map((item, index) => (
                    <CarouselItem
                        className="pl-[15px] sm:pl-5 md:basis-1/2 md:pl-[25px] lg:pl-[30px]"
                        key={index}>
                        {item}
                    </CarouselItem>
                ))}
            </CarouselContent>

            <div className="flex justify-center items-center gap-2 md:gap-3 pt-4 md:pt-5">
                <CarouselPrevious className="static" />

                <div className="flex justify-center items-center">
                    {videos.map((_, index) => (
                        <button
                            aria-current={index === activeIndex}
                            aria-label={`Go to slide ${index + 1}`}
                            className="mx-1 p-1 cursor-pointer"
                            key={index}
                            onClick={() => api?.scrollTo(index)}
                            type="button">
                            <span
                                className={cn(
                                    'block w-2 h-2 rounded-full',
                                    index === activeIndex
                                        ? 'bg-accent'
                                        : 'bg-black opacity-40'
                                )}
                            />
                        </button>
                    ))}
                </div>

                <CarouselNext className="static" />
            </div>
        </Carousel>
    )
}

export default MediaSlider
