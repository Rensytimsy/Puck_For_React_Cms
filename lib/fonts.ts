import {
    Manrope,
    DM_Serif_Display, 
    Source_Serif_4, 
    DM_Serif_Text,
    DM_Sans, 
    Lora,
    Space_Grotesk,
    Merriweather,
    Fraunces,
    Inter
} from "next/font/google"


export const manrope = Manrope({
    variable: "--font-manrope",
    weight: ["200", "300", "400"]
})

export const dm_serif = DM_Serif_Display({
    variable: "--font-dm-serif",
    weight: ["400"]
})

export const space_grotesk = Space_Grotesk({
    variable: "--font-space-grotesk",
    weight: ["300", "400", "500"]
})

export const lora = Lora({
    variable: "--font-lora",
    weight: ["400", "500"]
})

export const dm_sans = DM_Sans({
    variable: "--font-dm-sans",
    weight: ["300", "400", "500"]
})

export const dm_serif_text = DM_Serif_Text({
    variable: "--font-dm-serif-text",
    weight: ["400"]
})

export const source_serif_4 = Source_Serif_4({
    variable: "--font-source-serif-4",
    weight: ["300", "400", "500"]
})

export const merriweather = Merriweather({
    variable: "--font-merriweather",
    weight: ["300", "400", "500"]
})


export const fraunces = Fraunces({
    variable: "--font-merriweather",
    weight: ["300", "400", "500"]
})

export const inter = Inter({
    variable: "--font-merriweather",
    weight: ["300", "400", "500"]
})



