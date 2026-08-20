import { handleEnquiryPost } from "@/lib/enquiry/handle-enquiry-post";
import { NextRequest } from "next/server";

/** Alias for /api/enquiries — same handler */
export async function POST(req: NextRequest) {
  return handleEnquiryPost(req);
}
