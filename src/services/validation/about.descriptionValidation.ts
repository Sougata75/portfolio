import {z} from "zod";


export const DescriptionPayloadSchema = z.object({
    dscEn: z.string().min(1,"Required Field"),
    dscJp: z.string().min(1,"Required Field"),
    dscHi: z.string().min(1,"Required Field"),
    dscBn: z.string().min(1,"Required Field"),
})