import Image from 'next/image'
import Link from 'next/link'

const JOURNALS = [
    { dates: 'Jan 2019 – Present', name: 'British Journal of Management' },
    {
        dates: 'Jan 2020 – Present',
        name: 'Journal of Occupational Health Psychology',
    },
    { dates: 'Feb 2020 – Present', name: 'Journal of Organizational Behavior' },
]

interface EditorialBoardProps {
    imageAlt: string
    imageSrc: string
    linkHref: string
    linkLabel: string
    title: string
}

export default function EditorialRoles() {
    return (
        <section className="bg-gray-50">
            <div className="container mx-auto mt-6 md:mt-10 lg:mt-16 py-8 md:py-12 lg:py-16 px-4">
                <div className="prose max-w-full space-y-6 md:space-y-8 lg:space-y-10">
                    <div>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-0">
                            Editorial Roles
                        </h2>
                        <h3 className="text-base md:text-lg font-semibold">
                            Associate Editorship
                        </h3>
                        <p className="text-secondary text-sm md:text-base">
                            I am an Associate Editor of{' '}
                            <strong>Human Relations</strong>, a flagship journal
                            of the Tavistock Institute published for over 70
                            years.
                        </p>
                        <ul className="list-disc list-inside text-secondary text-sm md:text-base [&>li::marker]:text-hover">
                            <li>
                                Responsible for submissions in flexible work
                                practices, human resource management, proactive
                                work behaviours, and organisational psychology.
                            </li>
                            <li>
                                Lead media impact by supporting authors to
                                publish blog posts and develop short videos,
                                managing Human Relations&apos; YouTube,
                                Facebook, Twitter, and LinkedIn channels.
                            </li>
                        </ul>
                    </div>

                    <EditorialBoard
                        imageAlt="Human Relations Journal Logo"
                        imageSrc="/images/human-relations.webp"
                        linkHref="https://www.humanrelationsjournal.org/about/editorial-team/"
                        linkLabel="Human Relations Editorial Team"
                        title="Editorial Membership"
                    />
                    <EditorialBoard
                        imageAlt="Journal of Management Studies Logo"
                        imageSrc="/images/jms.webp"
                        linkHref="https://onlinelibrary.wiley.com/journal/14676486"
                        linkLabel="Journal of Management Studies Editorial Team"
                        title="Journal of Management Studies"
                    />
                </div>
            </div>
        </section>
    )
}

function EditorialBoard({
    imageAlt,
    imageSrc,
    linkHref,
    linkLabel,
    title,
}: EditorialBoardProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:gap-6">
            <div className="flex-1">
                <h3 className="text-base md:text-lg font-semibold mb-1">
                    {title}
                </h3>
                <ul className="list-disc list-inside text-secondary text-sm md:text-base [&>li::marker]:text-hover">
                    {JOURNALS.map(journal => (
                        <li key={journal.name}>
                            <strong>{journal.name}</strong> ({journal.dates})
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex-shrink-0 flex items-center justify-center mt-6 md:mt-0">
                <Link
                    className="group"
                    href={linkHref}
                    rel="noopener noreferrer"
                    target="_blank">
                    <Image
                        alt={imageAlt}
                        className="w-48 md:w-64 lg:w-80 xl:w-96 object-contain transition-transform group-hover:scale-105"
                        height={500}
                        src={imageSrc}
                        width={500}
                    />
                    <div className="text-xs text-center text-hover underline">
                        {linkLabel}
                    </div>
                </Link>
            </div>
        </div>
    )
}
