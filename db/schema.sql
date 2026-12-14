-- ============================================================================
-- Infinity Rise — Production PostgreSQL / Supabase Schema
-- Run this SQL in your PostgreSQL database or Supabase SQL Editor.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 120),
  business_email TEXT NOT NULL CHECK (char_length(business_email) BETWEEN 3 AND 180),
  phone_number TEXT NOT NULL CHECK (char_length(phone_number) BETWEEN 7 AND 32),
  company_name TEXT NOT NULL CHECK (char_length(company_name) BETWEEN 2 AND 140),
  required_service TEXT NOT NULL CHECK (char_length(required_service) BETWEEN 2 AND 120),
  estimated_budget TEXT NOT NULL CHECK (char_length(estimated_budget) BETWEEN 2 AND 80),
  project_description TEXT NOT NULL CHECK (char_length(project_description) BETWEEN 20 AND 3000),
  source_page TEXT NOT NULL DEFAULT '/',
  client_ip_hash TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'responded', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON public.enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_status_idx ON public.enquiries (status);

-- Recommended for Supabase: Enable Row-Level Security so anonymous/public clients
-- cannot read or mutate enquiries directly; server API routes use the service role key.
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Deny public access to enquiries" ON public.enquiries;
CREATE POLICY "Deny public access to enquiries"
  ON public.enquiries
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);
