import { cdnImage, type Image } from './image'

export interface Blog {
    authors: string[]
    date: Date | null
    description: string
    image: Image
    link: string
    name: string
    publisher: string
}

export const blogs: Blog[] = [
    {
        authors: ['Mireia Las Heras', 'Yasin Rofcanin'],
        date: new Date('2019-11-01T09:00:00'),
        description:
            'The more family-friendly employers are, the greater the benefits for them, their staff and society as a whole.',
        image: cdnImage(
            'c1dbceb4-4f86-4f66-a7a6-62eb5f77013a.webp',
            'Financial Times',
            1920,
            1188
        ),
        link: 'https://www.ft.com/content/2c50fadc-01f0-11ea-be59-e49b2a136b8d',
        name: 'Balanced lives help us all',
        publisher: 'Financial Times',
    },
    {
        authors: ['Yasin Rofcanin'],
        date: new Date('2018-11-01T09:00:00'),
        description:
            'The word’s population of elderly people – aged 70 or over – is expected to increase sharply in the coming decades. Many of these people will need some kind of care – and much of that care will come from family members who already have time-consuming jobs.',
        image: cdnImage(
            '0ef0e6e5-cd8a-43b8-a507-2086d3bdbedf.webp',
            'The Conversation',
            1920,
            1076
        ),
        link: 'https://theconversation.com/why-business-should-do-more-for-employees-looking-after-elderly-relatives-98275',
        name: 'Why business should do more for employees looking after elderly relatives',
        publisher: 'The Conversation',
    },
    {
        authors: ['Yasin Rofcanin'],
        date: null,
        description:
            'Dr Yasin Rofcanin is exploring the links between employee wellbeing and organisational productivity.',
        image: cdnImage(
            '205dfad5-8501-4642-89b0-d2eed4b71845.webp',
            'University of Bath Logo',
            1920,
            894
        ),
        link: 'https://www.bath.ac.uk/case-studies/empathy-in-organisations-how-considerate-managers-improve-employee-performance/',
        name: 'Empathy in organisations: How considerate managers improve employee performance',
        publisher: 'University of Bath',
    },
]
