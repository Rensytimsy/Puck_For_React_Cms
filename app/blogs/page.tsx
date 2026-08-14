import JournalIndexPage from "./blogPage"
// import {unstable_cache} from "next/cache"
import { GetBlogs } from "../page"




export default async function Blogs(){
    const blogs_data = await GetBlogs();
    return (
        <div>
            <JournalIndexPage blogs={blogs_data} />
        </div>
    )
}
