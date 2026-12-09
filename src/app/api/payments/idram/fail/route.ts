import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/site-url";

/** Idram's FAIL_URL. */
function failed() {
  return NextResponse.redirect(`${siteUrl()}/payment/return?result=fail`, 303);
}
export const GET = failed;
export const POST = failed;
