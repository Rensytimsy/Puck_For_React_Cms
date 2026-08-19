import JournalIndexPage from "./articlesPage"
import { Metadata } from "next";
// import {unstable_cache} from "next/cache"
import { GetBlogs } from "../page"
import { getPage } from "../../lib/get-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ puckPath: string[] }>;
}): Promise<Metadata> {
  const { puckPath = [] } = await params;

  const path = `/${puckPath.join("/")}`;
  const pageTitle = path.split("/")[2];

  const page = await getPage(path);
  

  return {
    title: page?.root?.props?.title,
    description: pageTitle
  };
}


export default async function Blogs(){
    const blogs_data = await GetBlogs();
    return (
        <div>
            <JournalIndexPage blogs={blogs_data} />
        </div>
    )
}
