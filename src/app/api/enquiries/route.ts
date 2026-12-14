import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { enquiryPayloadSchema } from "@/lib/validation/enquiry";
import {
  DatabaseConfigurationError,
  saveEnquiry,
} from "@/lib/db/enquiries";

const MAX_BODY_BYTES = 20 * 1024; // 20 KB
const MIN_HUMAN_FILL_MS = 2500;

function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

function hashClientIp(ip: string): string {
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY?.slice(0, 16) || "infinity-rise";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

function isSameOriginIfPresent(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host");
  if (!host) return true;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const noStoreHeaders = {
    "Cache-Control": "no-store, max-age=0",
  };

  if (!isSameOriginIfPresent(request)) {
    return NextResponse.json(
      { error: "Cross-origin requests are not permitted." },
      { status: 403, headers: noStoreHeaders }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported Content-Type. Expected application/json." },
      { status: 415, headers: noStoreHeaders }
    );
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload exceeds maximum allowed size." },
      { status: 413, headers: noStoreHeaders }
    );
  }

  const ipHash = hashClientIp(extractClientIp(request));
  const rateLimit = checkRateLimit(`enquiry:${ipHash}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many enquiries submitted from this network. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          ...noStoreHeaders,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Malformed JSON request body." },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const parsed = enquiryPayloadSchema.safeParse(jsonBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const { website, formLoadedAt, ...cleanEnquiry } = parsed.data;

  // Honeypot check: silently accept to avoid giving bots feedback
  if (website && website.trim().length > 0) {
    return NextResponse.json(
      {
        success: true,
        referenceId: "IR-ACCEPTED",
        message: "Thank you. Your enquiry has been received.",
      },
      { status: 200, headers: noStoreHeaders }
    );
  }

  // Timing check: protect against instantaneous automated bot submissions
  if (typeof formLoadedAt === "number") {
    const elapsedMs = Date.now() - formLoadedAt;
    if (elapsedMs >= 0 && elapsedMs < MIN_HUMAN_FILL_MS) {
      return NextResponse.json(
        {
          error:
            "Submission occurred too quickly. Please review your details and submit again.",
        },
        { status: 400, headers: noStoreHeaders }
      );
    }
  }

  try {
    const saved = await saveEnquiry(cleanEnquiry, ipHash);
    const shortRef = `IR-${saved.id.slice(0, 8).toUpperCase()}`;

    return NextResponse.json(
      {
        success: true,
        referenceId: shortRef,
        message:
          "Thank you for contacting Infinity Rise. Your enquiry has been recorded and our team will respond shortly.",
      },
      { status: 201, headers: noStoreHeaders }
    );
  } catch (error) {
    if (error instanceof DatabaseConfigurationError) {
      return NextResponse.json(
        {
          error:
            "Enquiry submission service is currently unavailable. Please contact us directly by email.",
        },
        { status: 503, headers: noStoreHeaders }
      );
    }

    console.error("[Enquiry API Error]", error);
    return NextResponse.json(
      {
        error:
          "An unexpected error occurred while saving your enquiry. Please try again shortly.",
      },
      { status: 500, headers: noStoreHeaders }
    );
  }
}
