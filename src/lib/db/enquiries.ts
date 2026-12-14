import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { createClient } from "@supabase/supabase-js";
import { Pool } from "pg";
import type { EnquiryInput } from "@/lib/validation/enquiry";

export interface StoredEnquiryRecord {
  id: string;
  storage: "supabase" | "postgres" | "local-dev";
  createdAt: string;
}

export class DatabaseConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DatabaseConfigurationError";
  }
}

declare global {
  var __infinityRisePgPool: Pool | undefined;
}

function getPgPool(): Pool {
  if (!global.__infinityRisePgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new DatabaseConfigurationError("DATABASE_URL is not configured.");
    }
    const useSsl = process.env.DATABASE_SSL !== "false";
    global.__infinityRisePgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 8_000,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    });
  }
  return global.__infinityRisePgPool;
}

/**
 * Persists a validated enquiry to Supabase, PostgreSQL, or local dev storage.
 * Never falls back to local file storage in production builds.
 */
export async function saveEnquiry(
  data: Omit<EnquiryInput, "website" | "formLoadedAt">,
  clientIpHash: string
): Promise<StoredEnquiryRecord> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && supabaseServiceKey) {
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    const { error } = await supabase.from("enquiries").insert({
      id,
      full_name: data.fullName,
      business_email: data.businessEmail,
      phone_number: data.phoneNumber,
      company_name: data.companyName,
      required_service: data.requiredService,
      estimated_budget: data.estimatedBudget,
      project_description: data.projectDescription,
      source_page: data.sourcePage,
      client_ip_hash: clientIpHash,
      status: "new",
      created_at: createdAt,
    });

    if (error) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }

    return { id, storage: "supabase", createdAt };
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (databaseUrl) {
    const pool = getPgPool();
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await pool.query(
      `INSERT INTO public.enquiries (
        id,
        full_name,
        business_email,
        phone_number,
        company_name,
        required_service,
        estimated_budget,
        project_description,
        source_page,
        client_ip_hash,
        status,
        created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'new', $11)`,
      [
        id,
        data.fullName,
        data.businessEmail,
        data.phoneNumber,
        data.companyName,
        data.requiredService,
        data.estimatedBudget,
        data.projectDescription,
        data.sourcePage,
        clientIpHash,
        createdAt,
      ]
    );

    return { id, storage: "postgres", createdAt };
  }

  if (process.env.NODE_ENV === "production" && process.env.ALLOW_LOCAL_ENQUIRY_FALLBACK !== "true") {
    throw new DatabaseConfigurationError(
      "Enquiry storage is not configured. Set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY or DATABASE_URL."
    );
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const dirPath = path.join(process.cwd(), ".local-data");
  const filePath = path.join(dirPath, "enquiries.ndjson");

  await fs.mkdir(dirPath, { recursive: true });
  await fs.appendFile(
    filePath,
    JSON.stringify({
      id,
      ...data,
      clientIpHash,
      status: "new",
      createdAt,
    }) + "\n",
    "utf8"
  );

  return { id, storage: "local-dev", createdAt };
}
