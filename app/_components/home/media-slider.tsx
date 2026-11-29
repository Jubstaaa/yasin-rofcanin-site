'use client'
import type React from 'react'
import type { Swiper as SwiperInstance } from 'swiper'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import { cn } from '@/lib/cn'
import 'swiper/css'

function MediaSlider({ videos }: { videos: React.ReactNode[] }) {
    const swiperRef = useRef<null | SwiperInstance>(null)
    const [activeIndex, setActiveIndex] = useState(0)

    const inlineArrowBtnClass =
        'bg-primary rounded-full shadow p-1.5 hover:bg-hover transition-colors cursor-pointer flex items-center justify-center w-8 h-8 group'
    const inlineArrowIconClass = 'w-4 h-4 text-white group-hover:text-white'

    return (
        <div className="relative w-full">
            <Swiper
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 25,
                    },
                    1024: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                }}
                className="w-full"
                loop={videos.length > 1}
                modules={[Autoplay]}
                onSlideChange={swiper => {
                    setActiveIndex(swiper.realIndex)
                }}
                onSwiper={swiper => {
                    swiperRef.current = swiper
                }}
                slidesPerView={1}
                spaceBetween={15}>
                {videos.map((item, index) => (
                    <SwiperSlide key={index}>{item}</SwiperSlide>
                ))}
            </Swiper>

            <div className="flex justify-center items-center gap-2 md:gap-3 pt-4 md:pt-5">
                <button
                    aria-label="Previous Slide"
                    className={inlineArrowBtnClass}
                    onClick={() => swiperRef.current?.slidePrev()}
                    style={{ boxShadow: '0 2px 8px rgba(34, 81, 144, 0.13)' }}
                    tabIndex={0}
                    type="button">
                    <ChevronLeft aria-hidden className={inlineArrowIconClass} />
                </button>

                <div className="flex justify-center items-center">
                    {videos.map((_, index) => (
                        <button
                            aria-current={index === activeIndex}
                            aria-label={`Go to slide ${index + 1}`}
                            className="mx-1 p-1 cursor-pointer"
                            key={index}
                            onClick={() =>
                                swiperRef.current?.slideToLoop(index)
                            }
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

                <button
                    aria-label="Next Slide"
                    className={inlineArrowBtnClass}
                    onClick={() => swiperRef.current?.slideNext()}
                    style={{ boxShadow: '0 2px 8px rgba(34, 81, 144, 0.13)' }}
                    tabIndex={0}
                    type="button">
                    <ChevronRight
                        aria-hidden
                        className={inlineArrowIconClass}
                    />
                </button>
            </div>
        </div>
    )
}

export default MediaSlider
