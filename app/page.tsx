import HomePage from "./homepage"
import { unstable_cache } from "next/cache";
import {prisma} from "../lib/prisma"

export const GetBlogs = unstable_cache(
    async() => {
        const blogs = await prisma.cmsBlog.findMany()
        return blogs
    },
    ["blogs"],
    {
        tags: ["blogs"],
        revalidate: 300
    }
)

export default async function Page(){
    const data = await GetBlogs()
    return <HomePage blogs={data}/>
}