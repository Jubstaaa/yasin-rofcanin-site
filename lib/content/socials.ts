import { FaInstagram, FaLinkedin } from 'react-icons/fa6'

import type { ContentIcon } from './icon'

interface Social {
    icon: ContentIcon
    link: string
    name: string
}

export const socials: Social[] = [
    {
        icon: FaLinkedin,
        link: 'https://www.linkedin.com/in/yasin-rofcanin-19a05956/',
        name: 'LinkedIn',
    },
    {
        icon: FaInstagram,
        link: 'https://www.instagram.com/yrofanin',
        name: 'Instagram',
    },
]
