import { CDN_URL } from '@/lib/site'

export interface Image {
    alt: string
    height: number
    src: string
    width: number
}

export const cdnImage = (
    file: string,
    alt: string,
    width: number,
    height: number
): Image => ({ alt, height, src: `${CDN_URL}/beta/${file}`, width })
