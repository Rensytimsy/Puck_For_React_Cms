import { unstable_cache } from "next/cache"


export const GetBlogs = unstable_cache(
    async() => {
        const blogs = await fetch(`${process.env.NEXT_PUBLIC_FRONTEND_URL}api/cms`, {method: "GET"});
        return blogs.json()
    },
    ["blogs"],
    {
        tags: ["blogs"],
        revalidate: 300
    }
)