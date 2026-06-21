import {z} from 'zod'

export const createDependencySchema = z.object({
    sourceId: z.uuid(),
    targetId: z.uuid()
})