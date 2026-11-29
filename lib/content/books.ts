import type { Image } from './image'

import humanFlourishing from './assets/09d1ca74-f05c-424b-b1ff-d4f27653e700.webp'
import idiosyncraticDeals from './assets/1042c299-1445-40b3-abcc-60b77277b010.webp'

interface Book {
    image: Image | null
    link: string
    name: string
    slug: string
}

export const books: Book[] = [
    {
        image: {
            alt: 'Cover of Human Flourishing',
            src: humanFlourishing,
        },
        link: 'https://researchportal.bath.ac.uk/en/publications/human-flourishing-a-multidisciplinary-perspective-on-neuroscience/',
        name: 'Human Flourishing: A Multidisciplinary Perspective on Neuroscience, Health, Organizations and Arts',
        slug: 'human-flourishing',
    },
    {
        image: {
            alt: 'Cover of Idiosyncratic Deals at Work',
            src: idiosyncraticDeals,
        },
        link: 'https://researchportal.bath.ac.uk/en/publications/does-what-happen-at-work-stay-at-work-flexibility-i-deals-and-emp/',
        name: 'Does What Happen at Work, Stay at Work? Flexibility I-Deals and Employee Lives Outside of the Workplace',
        slug: 'flexibility-ideals-cover',
    },
    {
        image: null,
        link: 'https://researchportal.bath.ac.uk/en/publications/idiosyncratic-deals-and-individualization-of-human-resource-manag/',
        name: 'Idiosyncratic Deals and Individualization of Human Resource Management Practices: The Growth of HR Differentiation',
        slug: 'idiosyncratic-deals',
    },
]
