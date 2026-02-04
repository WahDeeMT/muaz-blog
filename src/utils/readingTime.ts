/**
 * Reading Time Calculator
 * Calculates estimated reading time based on content length
 */

const WORDS_PER_MINUTE = 225 // Average reading speed

export function calculateReadingTime(text: string): number {
    const words = text.trim().split(/\s+/).length
    const minutes = Math.ceil(words / WORDS_PER_MINUTE)
    return Math.max(1, minutes) // Minimum 1 minute
}

export function calculateReadingTimeFromBlocks(blocks: { content: string }[]): number {
    const totalText = blocks.map((block) => block.content).join(' ')
    return calculateReadingTime(totalText)
}

export function formatReadingTime(minutes: number): string {
    if (minutes === 1) return '1 min read'
    return `${minutes} min read`
}
