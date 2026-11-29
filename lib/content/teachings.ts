import { ChartColumn, Compass, Users, Workflow } from 'lucide-react'

import type { ContentIcon } from './icon'

interface Teaching {
    icon: ContentIcon
    level: string
    name: string
}

export const teachings: Teaching[] = [
    {
        icon: ChartColumn,
        level: 'Master’s and MBA levels.',
        name: 'Analytics and Big Data Use in Human Resources Management',
    },
    {
        icon: Compass,
        level: 'MBA level.',
        name: 'Strategic and People Management',
    },
    {
        icon: Users,
        level: 'Undergraduate level.',
        name: 'Organizational Behaviour',
    },
    {
        icon: Workflow,
        level: 'Undergraduate level.',
        name: 'Business & Management',
    },
]
