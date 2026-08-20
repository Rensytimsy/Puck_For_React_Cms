import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";
import { getLoggedInUser } from "./auth.config";

export async function proxy(req: NextRequest) {
  const res = NextResponse.next({ request: req });

  const { message, user } = await getLoggedInUser();
  // console.log(await getLoggedInUser())


  if (req.nextUrl.pathname.endsWith("/edit")) {
    if (!user && !user?.super_user){
      return NextResponse.redirect(new URL("/", req.url))
    }else if(!getLoggedInUser){
      return NextResponse.redirect(new URL("/", req.url))
    }
  }


  if (req.method === "GET") {
    // Rewrite routes that match "/[...puckPath]/edit" to "/puck/[...puckPath]"
    if (req.nextUrl.pathname.endsWith("/edit")) {
      const pathWithoutEdit = req.nextUrl.pathname.slice(
        0,
        req.nextUrl.pathname.length - 5
      );
      const pathWithEditPrefix = `/puck${pathWithoutEdit}`;

      return NextResponse.rewrite(new URL(pathWithEditPrefix, req.url));
    }

    // Disable "/puck/[...puckPath]"
    if (req.nextUrl.pathname.startsWith("/puck")) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return res;
}
