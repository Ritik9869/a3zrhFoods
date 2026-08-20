import { handleEnquiryPost } from "@/lib/enquiry/handle-enquiry-post";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  return handleEnquiryPost(req);
}
