import { Client } from "./client";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getPage } from "../../lib/get-page";
import Link from "next/link"
import { getLoggedInUser } from "../../auth.config";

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

const getAutUser = async() => {
  return await getLoggedInUser()
}

export default async function Page({
  params,
}: {
  params: Promise<{ puckPath: string[] }>;
}) {

  const res = await getAutUser();
  // console.log(res)

  const { puckPath = [] } = await params;

  const path = `/${puckPath.join("/")}`;

  const data = await getPage(path);


  if (!data) {
    notFound();
  }

  return (
    <div className="max-w-screen flex flex-row justify-center align-center">
      {/* <Link href={{pathname: `${path}/edit`}}>
        Edit Blog
      </Link> */}
      <div className="max-w-5xl">
        {/* <div>
          <a className="text-blue-500 underline" href={`${path}/edit`}>Edit article Page</a>
        </div> */}
        <Client data={data} />  
      </div>
    </div>
  );
}

// Force static rendering
export const dynamic = "force-static";