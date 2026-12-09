import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/site-url";

/** Idram's SUCCESS_URL: send the customer on to their order (Idram may use GET or POST). */
function done() {
  return NextResponse.redirect(`${siteUrl()}/payment/return?result=success`, 303);
}
export const GET = done;
export const POST = done;
