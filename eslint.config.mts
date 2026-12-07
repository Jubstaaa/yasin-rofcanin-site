import { next } from '@jubstaa/config/eslint/next'
import { defineConfig } from 'eslint/config'

export default defineConfig([
    ...next({
        generated: ['components/ui/**'],
        tsconfigRootDir: import.meta.dirname,
    }),
])
