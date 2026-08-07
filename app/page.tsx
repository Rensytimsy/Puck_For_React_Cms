import HomePage from "./homepage"
import { GetBlogs } from "../lib/get_cms_data"


export default async function Page(){
    const data = await GetBlogs()
    return <HomePage blogs={data}/>
}