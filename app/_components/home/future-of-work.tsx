import Link from 'next/link'
import React from 'react'

import type { Image } from '@/lib/content/image'

import ImagePair from '@/app/_components/image-pair'
import { Button } from '@/components/ui/button'

interface FutureOfWorkProps {
    images: Image[]
}

function FutureOfWork({ images }: FutureOfWorkProps) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 container mx-auto pt-12 md:pt-16 lg:pt-24 px-4">
            <div className="prose">
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium">
                    Future of Work
                </h3>
                <span className="font-bold text-secondary text-sm md:text-base">
                    Future of Work Research Centre Leadership
                </span>
                <p className="text-sm md:text-base">
                    {' '}
                    I am a Co-Director of the{' '}
                    <b className="text-secondary">
                        <i>Future of Work</i>
                    </b>{' '}
                    Research at University of Bath, School of Management.
                </p>
                <ul className="list-disc list-inside text-secondary text-sm md:text-base [&>li::marker]:text-hover">
                    <li className="leading-loose">
                        We organise workshops on improving the quality of
                        research output at the School level (Sessions of Deep
                        Reading, Writing Retreats and Publishing in the USA
                        Journals) and developing sessions to the career
                        development of postgraduate students and early career
                        researchers (Sessions of Meet the Editors, Afternoon Tea
                        Talks).
                    </li>
                    <li className="leading-loose">
                        Furthermore, we carry out activities includingseries of
                        mini-conferences that key external stakeholders
                        (companies and practitioners). Please get in touch with
                        us if you are interested.
                    </li>
                    <li className="leading-loose">
                        Finally, our research centre regularly hosts Visiting
                        Researcher.
                    </li>
                </ul>
                <Button asChild>
                    <Link
                        href="https://www.bath.ac.uk/research-centres/future-of-work-fow-research-centre/"
                        rel="noopener noreferrer"
                        target="_blank">
                        CLICK THE SEE OUR WEBSITE
                    </Link>
                </Button>
            </div>

            <ImagePair images={images} />
        </div>
    )
}

export default FutureOfWork
