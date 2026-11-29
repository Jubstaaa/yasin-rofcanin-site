export type AnimatedTextSize = 'lg' | 'md' | 'xl'

export function animatedTextScale(
    size: AnimatedTextSize,
    textLength: number
): string {
    if (size === 'xl') {
        return 'scale-[0.5] md:scale-[0.6] lg:scale-75 xl:scale-85'
    }

    if (size === 'lg') {
        if (textLength > 18)
            return 'scale-[0.45] md:scale-[0.55] lg:scale-70 xl:scale-80'
        if (textLength > 15)
            return 'scale-[0.5] md:scale-[0.6] lg:scale-75 xl:scale-85'
        return 'scale-[0.6] md:scale-70 lg:scale-80 xl:scale-90'
    }

    if (textLength > 18)
        return 'scale-[0.5] md:scale-[0.65] lg:scale-80 xl:scale-90'
    if (textLength > 15)
        return 'scale-[0.6] md:scale-75 lg:scale-85 xl:scale-95'
    if (textLength > 12) return 'scale-75 md:scale-85 lg:scale-90 xl:scale-95'
    return 'scale-90 md:scale-95 lg:scale-100'
}
