import { z } from 'zod'

export const decimalToNumber = z.preprocess((val) => {
    if (typeof val === 'string' && val.trim() !== '') {
        const n = Number(val)
        return Number.isFinite(n) ? n : val
    }
    return val
}, z.number().finite())

export const toDate = z.preprocess((val) => {
    if (typeof val === 'string' || typeof val === 'number') {
        const d = new Date(val)
        return isNaN(d.getTime()) ? val : d
    }
    return val
}, z.date())