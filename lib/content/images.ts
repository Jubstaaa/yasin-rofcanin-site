import type { Image } from './image'

import invite1 from './assets/0400c12d-30ac-4488-9678-cc667cd99027.webp'
import work1 from './assets/a7f0eb6b-efbb-40ec-ac6e-ed04fcf1e5bd.webp'
import work0 from './assets/d1055085-0cfc-40d1-a46b-5d4906fbbd71.webp'
import invite0 from './assets/ed408820-47c2-4d1c-a18f-dc65121fb89e.webp'

export const inviteImages: Image[] = [
    {
        alt: 'Yasin Rofcanin presenting on stage at a Sales Networking event',
        src: invite0,
    },
    {
        alt: 'Yasin Rofcanin walking across the stage while giving a talk',
        src: invite1,
    },
]

export const futureOfWorkImages: Image[] = [
    { alt: 'Yasin Rofcanin', src: work0 },
    { alt: 'Yasin Rofcanin', src: work1 },
]
