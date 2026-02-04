/**
 * Number Formatting Utilities
 * Format large numbers for display (1.2k, 5.3k, etc.)
 */

export function formatNumber(num: number): string {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K'
    }
    return num.toString()
}

export function formatClaps(claps: number): string {
    return formatNumber(claps)
}

export function formatComments(comments: number): string {
    if (comments === 0) return ''
    if (comments === 1) return '1'
    return formatNumber(comments)
}
