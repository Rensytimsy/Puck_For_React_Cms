// app/api/cms/[[...puckPath]]/route.ts
import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export const prisma = new PrismaClient();

interface RouteParams {
  params: Promise<{
    puckPath?: string[];
  }>;
}

// -------------------------------------------------------------
// GET: Fetch layout data for a given page path
// -------------------------------------------------------------
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const resolvedParams = await params;
    const puckPathArray = resolvedParams.puckPath ?? [];
    const path = `/${puckPathArray.join("/")}`;

    const record = await prisma.cmsContent.findUnique({
      where: { path },
    });

    if (!record) {
      return NextResponse.json(
        { message: "Page content not found", path },
        { status: 404 }
      );
    }

    // Parse DB string back to JSON object for Puck
    const puckData = JSON.parse(record.data);
    return NextResponse.json(puckData);
  } catch (error) {
    console.error("Prisma GET Error:", error);
    return NextResponse.json(
      { message: "Failed to fetch page content" },
      { status: 500 }
    );
  }
}

// -------------------------------------------------------------
// POST: Save or Update (Upsert) layout JSON by page path
// -------------------------------------------------------------
export async function POST(
  request: Request,
  { params }: { params: Promise<{ puckPath?: string[] }> }
) {
  const { puckPath } = await params;

  const path = "/" + (puckPath ?? []).join("/");

  const body = await request.json();

  console.log(body);

  await prisma.cmsContent.upsert({
    where: {
      path,
    },
    create: {
      path,
      data: body,
    },
    update: {
      data: body,
    },
  });

  return Response.json({ success: true });
}