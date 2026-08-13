import { Client } from "./client";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getPage } from "../../lib/get-page";
import Link from "next/link"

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
    title: pageTitle,
    description: pageTitle
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ puckPath: string[] }>;
}) {
  const { puckPath = [] } = await params;

  const path = `/${puckPath.join("/")}`;

  const data = await getPage(path);

  if (!data) {
    notFound();
  }

  return (
    <div>
      {/* <Link href={{pathname: `${path}/edit`}}>
        Edit Blog
      </Link> */}
      <div>
        <a className="text-blue-500 underline" href={`${path}/edit`}>Edit Blog Page</a>
      </div>
      <Client data={data} />  
    </div>
  );
}

// Force static rendering
export const dynamic = "force-static";