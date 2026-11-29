interface Publication {
    authors: string[]
    date: Date
    link: string
    name: string
    publisher: string
}

interface PublicationCategory {
    description: string
    name: string
    publications: Publication[]
}

export const publicationCategories: PublicationCategory[] = [
    {
        description:
            'I explore and address questions on how work-family enrichment is achieved, how employees can avoid conflict and what are best possible solutions to ensure motivated employees across domains. Our research develops interesting concepts such as “family crafting”, “integration”, “segmentation” and “relational crafting”.',
        name: 'Work - Family Boundary Management',
        publications: [
            {
                authors: [
                    'Jakob Stollberger',
                    'Mireia Las Heras',
                    'Yasin Rofcanin',
                    'Maria Jose Bosch Kreis',
                ],
                date: new Date('2019-02-01T09:00:00'),
                link: 'https://www.sciencedirect.com/science/article/abs/pii/S0001879119300375',
                name: 'Serving followers and family? A trickle-down model of how servant leadership shapes employee work performance',
                publisher: 'Journal of Vocational Behavior',
            },
            {
                authors: [
                    'Yasin Rofcanin',
                    'Mireia Las Heras',
                    'Arnold B Bakker',
                ],
                date: new Date('2016-04-01T09:00:00'),
                link: 'https://pubmed.ncbi.nlm.nih.gov/27101338/',
                name: 'Family supportive supervisor behaviors and organizational culture: Effects on work engagement and performance',
                publisher: 'Journal of occupational Health Psychology ',
            },
        ],
    },
    {
        description:
            'How can employees be proactive? What is the role of managers and organizations? Are proactive work behaviours good or bad? In my recent papers, I develop and implement these ideas.',
        name: 'Proactive Work Behaviours',
        publications: [
            {
                authors: [
                    'Yasin Rofcanin',
                    'Arnold Bakker',
                    'Aykut Berber',
                    'Ismail Golgeci',
                    'Mireia Las Heras',
                ],
                date: new Date('2019-04-01T09:00:00'),
                link: 'https://journals.sagepub.com/doi/10.1177/0018726718779121',
                name: 'Relational job crafting: Exploring the role of employee motives with a weekly diary study',
                publisher: 'Human Relations',
            },
            {
                authors: [
                    'Ciara M. Kelly',
                    'Yasin Rofcanin',
                    'Mireia Las Heras',
                    'Chidiebere Ogbonnaya',
                    'Elise Marescaux',
                    'María José Bosch',
                ],
                date: new Date('2020-04-01T09:00:00'),
                link: 'https://www.sciencedirect.com/science/article/pii/S0001879119301472',
                name: 'Seeking an “i-deal” balance: Schedule-flexibility i-deals as mediating mechanisms between supervisor emotional support and employee work and home performance',
                publisher: 'Journal of Vocational Behavior',
            },
            {
                authors: [
                    'Yasin Rofcanin',
                    'Mireia Las Heras',
                    'P. Matthijs Bal',
                    'Jakob Stollberger',
                ],
                date: new Date('2017-10-01T09:00:00'),
                link: 'https://researchportal.bath.ac.uk/en/publications/how-do-flexibility-i-deals-relate-to-work-performance-exploring-t',
                name: 'How do flexibility i-deals relate to work performance? Exploring the roles of family performance and organizational context',
                publisher: 'Journal of Organisational Behaivour',
            },
        ],
    },
    {
        description:
            'Every employee is unique and has certain work needs and preferences. I develop and explore the idea of differentiating human resource practices for organizations.',
        name: 'Individualization of HRM Practices',
        publications: [
            {
                authors: [
                    'Yasin Rofcanin',
                    'Aykut Berber',
                    'Elise Marescaux',
                    'Matthjis Bal',
                    'Farooq Mughal',
                    'Mine Afacan Findikli',
                ],
                date: new Date('2018-12-01T09:00:00'),
                link: 'https://psycnet.apa.org/record/2017-24675-001',
                name: 'How do flexibility i‐deals relate to work performance? Exploring the roles of family performance and organizational context.',
                publisher: 'Human Resource Management Journal',
            },
            {
                authors: [
                    'Elise Marescaux',
                    'Yasin Rofcanin',
                    'Mireia Las Heras',
                ],
                date: new Date('2018-07-01T09:00:00'),
                link: 'https://journals.aom.org/doi/10.5465/AMBPP.2018.38',
                name: 'Seeing Eye to Eye on Family Supportive Supervisor Behaviors: The Impact on Employee Outcomes',
                publisher: 'Academy of Management Best Paper Proceedings',
            },
        ],
    },
]

export const publications = publicationCategories.flatMap(category =>
    category.publications.map(publication => ({
        ...publication,
        category: category.name,
    }))
)
