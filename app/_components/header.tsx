'use client'
import { Menu } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

import { cn } from '@/lib/cn'

import { NAV_LINKS, type NavLink } from './nav-links'

function Header() {
    const [isOpen, setIsOpen] = useState<boolean>(false)

    return (
        <header className="relative">
            <div
                className={cn(
                    'flex items-center justify-center h-[70px] md:h-[80px] lg:h-[90px] relative shadow bg-white z-20 transition-all gap-2 px-4 md:px-6 lg:px-8',
                    { 'rounded-b-none': isOpen }
                )}>
                <div className="max-w-7xl w-full mx-auto flex flex-row flex-nowrap items-center justify-between">
                    <Link href="/">
                        <Image
                            alt="Yasin Rofcanin Site Logo"
                            className="w-auto h-8 md:h-10 lg:h-12"
                            height={500}
                            src="/images/logo.png"
                            width={500}
                        />
                    </Link>
                    <nav
                        aria-label="Main"
                        className="hidden lg:flex items-center justify-center flex-1 gap-3 text-primary font-medium">
                        {NAV_LINKS.map(link => (
                            <NavItem
                                className="p-4 transition-all duration-300 hover:text-hover text-base whitespace-nowrap font-medium"
                                key={link.href}
                                link={link}
                            />
                        ))}
                    </nav>
                </div>

                <button
                    aria-controls="mobile-menu"
                    aria-expanded={isOpen}
                    aria-label="Menu"
                    className="lg:hidden mr-2 cursor-pointer"
                    onClick={() => {
                        setIsOpen(state => !state)
                    }}
                    type="button">
                    <Menu aria-hidden className="w-7 h-7 md:w-8 md:h-8" />
                </button>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.nav
                        animate={{ opacity: 1 }}
                        aria-label="Main"
                        className="absolute w-full top-full left-0 flex flex-col items-center p-0 border border-divider bg-white rounded-t-none backdrop-blur-[10px] z-20"
                        exit={{ opacity: 0 }}
                        id="mobile-menu"
                        initial={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}>
                        {NAV_LINKS.map(link => (
                            <NavItem
                                className="w-full text-center py-3 text-base md:text-lg font-medium transition-all duration-300 hover:text-[#475569] active:opacity-50"
                                key={link.href}
                                link={link}
                                onNavigate={() => {
                                    setIsOpen(false)
                                }}
                            />
                        ))}
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    )
}

function NavItem({
    className,
    link,
    onNavigate,
}: {
    className: string
    link: NavLink
    onNavigate?: () => void
}) {
    return (
        <Link
            className={className}
            href={link.href}
            {...(onNavigate && { onClick: onNavigate })}
            rel={link.external ? 'noopener noreferrer' : undefined}
            target={link.external ? '_blank' : undefined}>
            {link.name}
        </Link>
    )
}

export default Header
