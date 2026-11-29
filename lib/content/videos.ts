import { cdnImage, type Image } from './image'

export type Video = LinkedVideo | YouTubeVideo

interface BaseVideo {
    descriptionHtml: string
    title?: string
}

interface LinkedVideo extends BaseVideo {
    image: Image
    link: string
}

interface YouTubeVideo extends BaseVideo {
    youtubeId: string
}

export const videos: Video[] = [
    {
        descriptionHtml:
            '<p>Here, my talk focuses on how companies and organisations can implement idiosyncratic deals in a fair and effective way. From <a href="https://researchportal.bath.ac.uk/en/publications/co-worker-reactions-to-i-deals-through-the-lens-of-social-compari" target="_blank" rel="noreferrer"><em>our published paper</em></a> at Human Relations.</p>',
        title: 'Co-worker reactions to idiosyncratic deals',
        youtubeId: 'bun72cIXHd0',
    },
    {
        descriptionHtml: '<p>New ways of working and flexibility.</p>',
        title: 'New ways of working and flexibility',
        youtubeId: 'W3GoTvGvVMM',
    },
    {
        descriptionHtml:
            '<p>Women and leadership talk. A key take away from my talk.</p>',
        title: 'Women and leadership',
        youtubeId: 'C-aPws4MIoc',
    },
    {
        descriptionHtml:
            '<p>A short talk on how to work from home and manage work-family under Covid-19.</p>',
        image: cdnImage(
            '205dfad5-8501-4642-89b0-d2eed4b71845.webp',
            'University of Bath Logo',
            1920,
            894
        ),
        link: 'https://x.com/UniofBath/status/1244618911636742145',
    },
    {
        descriptionHtml:
            '<p>AI &amp; The Future of Work: Dr Margaret Heffernan and Prof Yasin Rofcanin</p>',
        youtubeId: 'VQjoKiA70aU',
    },
]
