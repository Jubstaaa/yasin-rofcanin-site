import { config, type IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons'

config.autoAddCss = false

interface Social {
    icon: IconDefinition
    link: string
    name: string
}

export const socials: Social[] = [
    {
        icon: faLinkedin,
        link: 'https://www.linkedin.com/in/yasin-rofcanin-19a05956/',
        name: 'LinkedIn',
    },
    {
        icon: faInstagram,
        link: 'https://www.instagram.com/yrofanin',
        name: 'Instagram',
    },
]
