import type * as React from 'react'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'

const buttonVariants = cva(
    'focus-visible:outline-primary relative flex shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
    {
        defaultVariants: {
            size: 'default',
            variant: 'default',
        },
        variants: {
            size: {
                'default': 'h-[57px] w-min px-10 text-sm',
                'icon-sm': 'size-8 p-1.5 [&_svg]:size-4',
                'sm': 'h-6 w-min px-1.5 lg:h-9 lg:px-2',
            },
            variant: {
                default:
                    'border border-black font-bold transition-all duration-500 hover:bg-black hover:text-white',
                solid: 'bg-primary hover:bg-hover rounded-full text-white shadow-[0_2px_8px_rgba(34,81,144,0.13)] transition-colors',
            },
        },
    }
)

function Button({
    asChild = false,
    className,
    size = 'default',
    variant = 'default',
    ...props
}: React.ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean
    }) {
    const Comp = asChild ? Slot.Root : 'button'

    return (
        <Comp
            className={cn(buttonVariants({ className, size, variant }))}
            data-size={size}
            data-slot="button"
            data-variant={variant}
            {...props}
        />
    )
}

export { Button, buttonVariants }
