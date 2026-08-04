import { Data } from "@puckeditor/core";
import { prisma } from "../app/api/cms/[[...puckPath]]/route";
export async function getPage(path: string): Promise<Data | null> {
  const page = await prisma.cmsContent.findUnique({
    where: {
      path,
    },
  });

  if (!page) {
    return null;
  }

  // If your Prisma model is:
  // data String
  return page.data as Data;

  // If you change the field to Json, replace the line above with:
  // return page.data as Data;
}