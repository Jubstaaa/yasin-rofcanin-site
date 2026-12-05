import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import PageHero from '@/app/_components/page-hero'
import { type Blog as BlogEntry, blogs } from '@/lib/content/blogs'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
    description:
        "Explore Yasin Rofcanin's blog posts and external publications. Insights on organisational behaviour, flexible work practices, and academic research.",
    openGraphDescription:
        "Explore Yasin Rofcanin's blog posts and external publications on organisational behaviour and research.",
    path: '/opinions',
    title: 'Blog',
})

function BlogPage() {
    return (
        <>
            <PageHero
                description="Insights, stories, and updates from my professional journey."
                title="Blog"
            />

            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 px-4 md:px-8 max-w-none pt-8 md:pt-12 lg:pt-16">
                <BlogSection />
            </div>
        </>
    )
}

function BlogSection() {
    return (
        <section>
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Media Appearances</h2>
                <p className="text-gray-600">
                    Media appearances and interviews
                </p>
            </div>

            <div className="space-y-6">
                {blogs.map(blog => (
                    <BlogCard blog={blog} key={blog.name} />
                ))}
            </div>
        </section>
    )
}

export default BlogPage

function BlogCard({ blog }: { blog: BlogEntry }) {
    return (
        <article className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group">
            <div className="mb-4 overflow-hidden rounded-lg">
                <Image
                    alt={blog.image.alt}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    height={200}
                    src={blog.image.src}
                    width={400}
                />
            </div>

            <div className="space-y-3">
                <h3 className="text-xl font-bold line-clamp-2 group-hover:text-hover transition-colors">
                    {blog.name}
                </h3>
                {blog.description && (
                    <p className="text-sm text-gray-600 line-clamp-3">
                        {blog.description}
                    </p>
                )}
                <div className="text-xs text-gray-500 space-y-1">
                    <div className="font-medium">{blog.authors.join(', ')}</div>
                    {blog.publisher && <div>{blog.publisher}</div>}
                    {blog.date && (
                        <div>
                            {new Date(blog.date).toLocaleString('en-US', {
                                month: 'long',
                                year: 'numeric',
                            })}
                        </div>
                    )}
                </div>
                <Link
                    className="inline-flex items-center gap-2 text-hover font-semibold hover:underline text-sm mt-3 group/link"
                    href={blog.link}
                    target="_blank">
                    READ MORE
                    <span className="sr-only">: {blog.name}</span>
                    <ArrowRight
                        aria-hidden
                        className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                    />
                </Link>
            </div>
        </article>
    )
}
