import { describe, expect, it } from 'vitest'

import { animatedTextScale } from './animated-text-scale'

describe('animatedTextScale', () => {
    it('uses one scale for xl text whatever its length', () => {
        expect(animatedTextScale('xl', 5)).toBe(animatedTextScale('xl', 40))
    })

    it('shrinks lg text as it gets longer', () => {
        expect(animatedTextScale('lg', 8)).toContain('scale-[0.6]')
        expect(animatedTextScale('lg', 16)).toContain('scale-[0.5]')
        expect(animatedTextScale('lg', 19)).toContain('scale-[0.45]')
    })

    it('shrinks md text at 13, 16 and 19 characters', () => {
        expect(animatedTextScale('md', 12)).toContain('scale-90')
        expect(animatedTextScale('md', 13)).toContain('scale-75')
        expect(animatedTextScale('md', 16)).toContain('scale-[0.6]')
        expect(animatedTextScale('md', 19)).toContain('scale-[0.5]')
    })

    it('matches the scales the page shipped for each real heading', () => {
        expect(animatedTextScale('xl', 'TEACHINGS'.length)).toBe(
            'scale-[0.5] md:scale-[0.6] lg:scale-75 xl:scale-85'
        )
        expect(animatedTextScale('lg', 'VISITING POSITIONS'.length)).toBe(
            'scale-[0.5] md:scale-[0.6] lg:scale-75 xl:scale-85'
        )
        expect(animatedTextScale('md', 'Selected Publications'.length)).toBe(
            'scale-[0.5] md:scale-[0.65] lg:scale-80 xl:scale-90'
        )
    })
})
