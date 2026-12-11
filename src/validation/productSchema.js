import {z} from "zod";

export const productCreateSchema = z.object({
    name: z.string()
    .trim()
    .min(3, {message: "O nome deve ter pelo monos 3 caracteres."})
    .max(80, {message: "O nome deve ter no máximo 80 caracteres."}),
    price_cents: z.number()
    .int({message: "O preço deve ser um número inteiro."})
    .min(100, {message: "O preço deve ser no mínimo 100."}).max(1000000, {message: "O preço deve ser no máximo 1.000.000."}),
    published: z.boolean().default(false)
})