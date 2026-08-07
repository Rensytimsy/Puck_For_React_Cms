import { Client } from "./client";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getPage } from "../../lib/get-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ puckPath: string[] }>;
}): Promise<Metadata> {
  const { puckPath = [] } = await params;

  const path = `/${puckPath.join("/")}`;

  const page = await getPage(path);
  // console.log(page.root.props)

  return {
    title: page?.root?.props?.title ?? "Untitled Page",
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
  console.log(data);

  if (!data) {
    notFound();
  }

  return <Client data={data} />;
}

// Force static rendering
export const dynamic = "force-static";