import Image from 'next/image'
import React from 'react'

import AnimatedText from '@/app/_components/animated-text'
import ContentIcon from '@/app/_components/content-icon'
import { teachings } from '@/lib/content'

function Teachings() {
    return (
        <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 items-center px-4">
            <AnimatedText
                className="text-[80px] md:text-[120px] lg:text-[160px] xl:text-[200px] text-[#f1f1f1] font-extrabold text-center -mb-10 md:-mb-14 lg:-mb-20"
                size="xl"
                text="TEACHINGS"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 container mx-auto gap-4 md:gap-6">
                {teachings.map(teaching => (
                    <div
                        className="group flex flex-col gap-3 md:gap-4 items-start p-6 md:p-8 border border-transparent hover:border-primary relative overflow-hidden"
                        key={teaching.id}>
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                            <Image
                                alt="Background"
                                className="object-cover"
                                fill
                                src="/images/service-bg_1.jpg"
                            />
                        </div>
                        <ContentIcon
                            className="w-10 h-10 md:w-12 md:h-12 relative"
                            name={teaching.icon}
                        />
                        <h3 className="text-lg md:text-xl font-medium relative">
                            {teaching.name}
                        </h3>
                        <span className="text-secondary text-sm md:text-base relative">
                            {teaching.level}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Teachings
