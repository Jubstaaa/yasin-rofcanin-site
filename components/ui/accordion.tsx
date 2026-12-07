'use client'

import type * as React from 'react'

import { cn } from 'cn'
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { Accordion as AccordionPrimitive } from 'radix-ui'

function Accordion({
    className,
    ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
    return (
        <AccordionPrimitive.Root
            className={cn('flex w-full flex-col gap-4', className)}
            data-slot="accordion"
            {...props}
        />
    )
}

function AccordionContent({
    children,
    className,
    ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
    return (
        <AccordionPrimitive.Content
            className="overflow-hidden duration-300 ease-in-out data-open:animate-accordion-down data-closed:animate-accordion-up"
            data-slot="accordion-content"
            {...props}>
            <div className={cn('bg-gray-50 px-6 py-4', className)}>
                {children}
            </div>
        </AccordionPrimitive.Content>
    )
}

function AccordionItem({
    className,
    ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
    return (
        <AccordionPrimitive.Item
            className={cn(
                'overflow-hidden rounded-lg border border-gray-200',
                className
            )}
            data-slot="accordion-item"
            {...props}
        />
    )
}

function AccordionTrigger({
    children,
    className,
    ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
    return (
        <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
                className={cn(
                    'group/accordion-trigger flex w-full cursor-pointer items-center justify-between bg-white px-6 py-4 text-left transition-colors outline-none hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-expanded:bg-gray-50 disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:size-6 **:data-[slot=accordion-trigger-icon]:text-gray-500',
                    className
                )}
                data-slot="accordion-trigger"
                {...props}>
                {children}
                <ChevronDownIcon
                    aria-hidden
                    className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
                    data-slot="accordion-trigger-icon"
                />
                <ChevronUpIcon
                    aria-hidden
                    className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
                    data-slot="accordion-trigger-icon"
                />
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
