/**
 * Dev-only: send a test enquiry email via Brevo.
 * Run: npx tsx scripts/send-test-enquiry.ts
 * Requires .env.local with BREVO_API_KEY and ENQUIRY_SENDER_EMAIL
 */
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

function loadEnvLocal() {
  const path = resolve(process.cwd(), ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim();
  }
}

async function main() {
  loadEnvLocal();

  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3001";
  const payload = {
    type: "bulk",
    name: "Test Customer",
    email: "test@example.com",
    company: "A3ZRH Test Company",
    country: "United Arab Emirates",
    mobile: "+971000000000",
    requirementDetails: "This is a test enquiry from the A3ZRH website.",
    locale: "en",
    items: [
      {
        productId: "bp-ig-classic",
        productName: "ignored",
        brandName: "ignored",
        quantity: "10",
        unit: "bags",
      },
    ],
  };

  console.log("Sending test enquiry to", base + "/api/enquiry");
  const res = await fetch(`${base}/api/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  console.log("Status:", res.status);
  console.log("Response:", json);
  if (!res.ok) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
