import HomePage from "./homepage"
import { unstable_cache } from "next/cache";
import {prisma} from "../lib/prisma";
import BlogHeroSection from './components/blogHeroSection';
import Footer from "./components/footer";
import {Metadata} from "next"
import { getLoggedInUser } from "../auth.config";


const metadata:Metadata = {
    title: {
        default: "Digital Marketing Insights, SEO & Growth Strategies",
        template: "%s | Carol the online digital coach"
    },
    description: "Discover expert insights on SEO, digital marketing, lead generation, content strategy, websites, AI marketing, and online business growth."
}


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
    const data = await GetBlogs();
    const isLoggedIn = await getLoggedInUser()
    return (
    <div>
        <HomePage blogs={data} authDetails={isLoggedIn}/>
        <Footer />
    </div>
)
}