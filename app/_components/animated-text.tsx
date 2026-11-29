'use client'

import { motion, useInView } from 'motion/react'
import React, { useRef } from 'react'

import { animatedTextScale, type AnimatedTextSize } from './animated-text-scale'

interface AnimatedTextProps {
    className?: string
    size: AnimatedTextSize
    text: string
}

export default function AnimatedText({
    className,
    size,
    text,
}: AnimatedTextProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { margin: '-100px', once: true })

    return (
        <div
            className="w-full flex justify-center overflow-hidden px-2"
            ref={ref}>
            <div
                className={`${className} flex justify-center uppercase gap-1 md:gap-2 lg:gap-3 xl:gap-4 ${animatedTextScale(size, text.length)} origin-center transition-transform`}>
                {text.split('').map((char, index) => (
                    <motion.span
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: -100 }
                        }
                        className={`inline-block flex-shrink-0 ${char === ' ' ? 'w-2 md:w-3 lg:w-4' : ''}`}
                        initial={{ opacity: 0, y: -100 }}
                        key={index}
                        transition={{
                            delay: index * 0.12,
                            duration: 1.2,
                            ease: [0.22, 1, 0.36, 1],
                        }}>
                        {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                ))}
            </div>
        </div>
    )
}
