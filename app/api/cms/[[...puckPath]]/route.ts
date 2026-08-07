// app/api/cms/[[...puckPath]]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma"


interface RouteParams {
  params: Promise<{
    puckPath?: string[];
  }>;
}


export interface CmsBlogRecord {
  id: number;
  path: string;
  data: JSON;
  createdAt: Date;
  updatedAt: Date;
}

export async function GET(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const resolvedParams = await params;
    const puckPathArray = resolvedParams.puckPath ?? [];

    if (puckPathArray.length > 0) {
      const path = `/${puckPathArray.join("/")}`;

      const record = await prisma.cmsBlog.findUnique({
        where: { path },
      });

      if (!record) {
        return NextResponse.json(
          {
            message: "Page content not found",
            path,
          },
          { status: 404 }
        );
      }

      return NextResponse.json(record.data);
    }

    const records = await prisma.cmsBlog.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    if (records.length === 0) {
      return NextResponse.json(
        {
          message: "No blogs found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(records);

  } catch (error) {
    console.error("Prisma GET Error:", error);

    return NextResponse.json(
      {
        message: "Failed to fetch page content",
      },
      { status: 500 }
    );
  }
}


export async function POST(
  request: Request,
  { params }: { params: Promise<{ puckPath?: string[] }> }
) {
  try {
    const { puckPath } = await params;

    const path = "/" + (puckPath ?? []).join("/");

    const body = await request.json();

    console.log("Path:", path);
    console.log("Body:", body);

    const result = await prisma.cmsBlog.upsert({
      where: { path },
      create: {
        path,
        data: body,
      },
      update: {
        data: body,
      },
    });

    console.log(result);

    return Response.json({ success: true });
  } catch (error) {
    console.error("POST ERROR:", error);

    return Response.json(
      {
        message: "Failed",
        error: String(error),
      },
      { status: 500 }
    );
  }
}