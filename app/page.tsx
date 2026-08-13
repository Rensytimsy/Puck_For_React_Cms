import HomePage from "./homepage"
import { unstable_cache } from "next/cache";
import {prisma} from "../lib/prisma";
import BlogHeroSection from './components/blogHeroSection';
import Footer from "./components/footer";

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
    return (
    <div>
        <HomePage blogs={data}/>
        <Footer />
    </div>
)
}