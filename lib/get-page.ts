import { Data } from "@puckeditor/core";
import {prisma} from "../lib/prisma"

type JsonCms = {
    id: number,
    path: string,
    createdAt: Date,
    updatedAt: Date,
    data: JSON
}

export async function getPage(path: string): Promise<Data | null> {
  const page:any  = await prisma.cmsBlog.findUnique({
    where: {
      path,
    },
  });

  if (!page) {
    return null;
  }

  // If your Prisma model is:
  // data String
  return page.data?.data as Data;

  // If you change the field to Json, replace the line above with:
  // return page.data as Data;
}