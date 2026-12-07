import Link from 'next/link'
import React from 'react'

import AnimatedText from '@/app/_components/animated-text'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { visitings } from '@/lib/content/visitings'

function Visiting() {
    const visitingPositions = visitings

    return (
        <div className="p-4 md:p-8 lg:p-12 xl:p-16">
            <AnimatedText
                className="text-[60px] md:text-[90px] lg:text-[120px] xl:text-[140px] text-[#f1f1f1] font-extrabold text-center"
                size="lg"
                text="VISITING POSITIONS"
            />
            <Accordion type="multiple">
                {visitingPositions.map(visiting => (
                    <AccordionItem key={visiting.name} value={visiting.name}>
                        <AccordionTrigger>
                            <span className="block text-lg font-medium">
                                <span className="block text-sm md:text-base">
                                    <Link
                                        className="font-bold"
                                        href={visiting.link}
                                        target="_blank">
                                        {visiting.name}
                                    </Link>{' '}
                                    ({visiting.location})
                                </span>
                            </span>
                        </AccordionTrigger>
                        <AccordionContent>
                            <p className="text-gray-600 text-sm md:text-base mb-2">
                                {visiting.description}
                            </p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    )
}

export default Visiting
