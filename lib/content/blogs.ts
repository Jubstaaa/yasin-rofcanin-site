import { cdnImage, type Image } from './image'

export type Blog = ExternalBlog | PersonalBlog

interface BaseBlog {
    authors: string[]
    date: Date | null
    description: string
    image: Image
    name: string
}

interface ExternalBlog extends BaseBlog {
    link: string
    publisher: string
    type: 'external'
}

interface PersonalBlog extends BaseBlog {
    contentHtml: string
    slug: string
    type: 'personal'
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
        type: 'external',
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
        type: 'external',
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
        type: 'external',
    },
    {
        authors: ['Yasin Rofcanin', 'İlker Balcılar'],
        contentHtml:
            '<img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/a7f0eb6b-efbb-40ec-ac6e-ed04fcf1e5bd.webp" alt="Yasin Rofcanin" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>1. <strong>Attack on Titan</strong></h2><p>A gripping blend of action and mystery, <em>Attack on Titan</em> kept me on the edge of my seat. Its philosophical themes and unexpected plot twists added depth to the storyline, making it a binge-worthy experience that I completed in just a week.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/d1055085-0cfc-40d1-a46b-5d4906fbbd71.webp" alt="Yasin Rofcanin" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>2. <strong>Neon Genesis Evangelion</strong></h2><p>Though it doesn&#x27;t have the rapid pacing of some modern series, <em>Neon Genesis Evangelion</em> offers a thought-provoking journey. Its exploration of psychological and sociological themes, combined with religious symbolism, creates a unique atmosphere that resonates even decades after its release.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/205dfad5-8501-4642-89b0-d2eed4b71845.webp" alt="University of Bath Logo" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>3. <strong>Demon Slayer: Kimetsu no Yaiba</strong></h2><p>With its stunning animation and compelling storyline, <em>Demon Slayer</em> stands out as a modern masterpiece. The battles are visually spectacular, and the protagonist&#x27;s determination to grow stronger adds emotional weight to the narrative.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/0ef0e6e5-cd8a-43b8-a507-2086d3bdbedf.webp" alt="The Conversation" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>4. <strong>Cyberpunk: Edgerunners</strong></h2><p>Set in the vibrant world of Night City, <em>Cyberpunk: Edgerunners</em> delivers a concise yet impactful story. The series masterfully combines a melancholic narrative with top-tier animation, making it a memorable watch even for those unfamiliar with the <em>Cyberpunk 2077</em> game.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/c1dbceb4-4f86-4f66-a7a6-62eb5f77013a.webp" alt="Financial Times" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>5. <strong>Kuroko&#x27;s Basketball</strong></h2><p>As a fan of sports anime, <em>Kuroko&#x27;s Basketball</em> hit all the right notes. The intense matches, character development, and team dynamics reminded me of classics like <em>Captain Tsubasa</em>, making it a thrilling ride from start to finish.</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/06268460-b5ca-4e6c-9e6d-b49619a5f4d9.webp" alt="Yasin Rofcanin" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>6. <strong>Code Geass</strong></h2><p><em>Code Geass</em> offers a gripping tale of strategy and rebellion. The protagonist&#x27;s tactical genius and the series&#x27; intricate plot twists kept me engaged throughout. Its emotional depth and thought-provoking themes make it a standout in the mecha genre.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/8ae0395c-c677-4a99-82a5-63d0c18cb888.webp" alt="Yasin Rofcanin" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>7. <strong>Death Note</strong></h2><p>A classic battle of wits, <em>Death Note</em> remains one of my all-time favorites. The psychological duel between Light and L is both thrilling and intellectually stimulating. I&#x27;ve revisited the series multiple times, always captivated by its intricate storytelling.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/6dcb5970-fec2-46b9-be15-9a36d78e3763.webp" alt="Yasin Rofcanin" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>8. <strong>Yu-Gi-Oh! Duel Monsters</strong></h2><p>Rewatching <em>Yu-Gi-Oh!</em> as an adult brought a wave of nostalgia. Beyond the card games, the series offers engaging storylines and character arcs that stand the test of time. It&#x27;s a delightful blend of childhood memories and timeless entertainment.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/a7f0eb6b-efbb-40ec-ac6e-ed04fcf1e5bd.webp" alt="Yasin Rofcanin" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>9. <strong>Anohana: The Flower We Saw That Day</strong></h2><p>Seeking an emotional narrative, <em>Anohana</em> delivered a heartfelt story of friendship and loss. Its concise storytelling and poignant moments left a lasting impression, making it a touching experience despite its brevity.​</p><hr /><img src="https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com/beta/d1055085-0cfc-40d1-a46b-5d4906fbbd71.webp" alt="Yasin Rofcanin" class="w-auto lg:max-h-96 h-auto shadow object-contain rounded-lg" loading="lazy" /><h2>10. <strong>Naruto</strong></h2><p>The anime that sparked my journey into the anime world, <em>Naruto</em> holds a special place in my heart. From its diverse cast of characters to the intricate world-building, the series offers a rich tapestry of stories and emotions. Witnessing the characters&#x27; growth and their individual journeys made it an unforgettable adventure.​</p><hr /><p>Each of these series has offered unique experiences, enriching my appreciation for the diverse world of anime. Whether you&#x27;re new to anime or a seasoned viewer, I hope this list provides inspiration for your next watch.​</p>',
        date: new Date('2025-07-05T09:00:00'),
        description: 'Excepturi dolore do ',
        image: cdnImage(
            'c5d67418-1184-4eb2-98fc-e140956e0f24.webp',
            '',
            1920,
            1201
        ),
        name: 'Seth Chavez',
        slug: 'my-awesome-blog-post',
        type: 'personal',
    },
]

export const personalBlogs = blogs.filter(
    (blog): blog is PersonalBlog => blog.type === 'personal'
)

export const findPersonalBlog = (slug: string): PersonalBlog | undefined =>
    personalBlogs.find(blog => blog.slug === slug)
