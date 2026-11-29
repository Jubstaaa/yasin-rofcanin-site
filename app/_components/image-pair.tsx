'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import React from 'react'

import type { Image as ContentImage } from '@/lib/content/image'

interface ImagePairProps {
    images: ContentImage[]
}

function ImagePair({ images }: ImagePairProps) {
    const [first, second] = images

    return (
        <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
            {first && second && (
                <>
                    <motion.div
                        className="absolute top-0 left-0 w-full md:w-[85%] lg:w-[80%] h-[200px] md:h-[300px] lg:h-[400px]"
                        initial={{ opacity: 0, x: 100 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        viewport={{ margin: '-100px', once: true }}
                        whileInView={{ opacity: 1, x: 0 }}>
                        <Image
                            alt={first.alt}
                            className="object-cover rounded-lg"
                            fill
                            src={first.src}
                        />
                    </motion.div>

                    <motion.div
                        className="absolute bottom-0 right-0 w-full md:w-[85%] lg:w-[80%] h-[200px] md:h-[300px] lg:h-[400px]"
                        initial={{ opacity: 0, x: -100 }}
                        transition={{
                            delay: 0.2,
                            duration: 0.8,
                            ease: 'easeOut',
                        }}
                        viewport={{ margin: '-100px', once: true }}
                        whileInView={{ opacity: 1, x: 0 }}>
                        <Image
                            alt={second.alt}
                            className="object-cover rounded-lg"
                            fill
                            src={second.src}
                        />
                    </motion.div>
                </>
            )}
        </div>
    )
}

export default ImagePair
