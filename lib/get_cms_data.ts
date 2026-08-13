import { unstable_cache } from "next/cache"
import { prisma } from "./prisma" // adjust this path to your Prisma client

export const GetBlogs = unstable_cache(
    async () => {
        const blogs = await prisma.cmsBlog.findMany({
            orderBy: {
                createdAt: "desc", // adjust field name if yours is different
            },
        });

        return blogs;
    },
    ["blogs"],
    {
        tags: ["blogs"],
        revalidate: 300
    }
)