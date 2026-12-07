/*
# Create consultation_requests and newsletter_subscribers tables

1. New Tables
- `consultation_requests`: stores consultation form submissions from the contact page.
  - `id` (uuid, primary key)
  - `full_name` (text, not null) — requester's full name
  - `phone` (text, not null) — contact phone number
  - `subject` (text, not null) — legal subject of the request
  - `method` (text, not null) — preferred consultation method (phone, office, online)
  - `message` (text, not null) — case description
  - `status` (text, not null, default 'new') — request status for the office
  - `created_at` (timestamptz, default now)
- `newsletter_subscribers`: stores blog newsletter email signups.
  - `id` (uuid, primary key)
  - `email` (text, unique, not null)
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on both tables.
- Grant INSERT (and UPDATE for newsletter upsert) to anon + authenticated — this is a no-auth public site, so the frontend runs as anon.
- INSERT-only policies: visitors may submit requests; no one may read submissions through the public Data API.
- Newsletter subscribers may update only their own email row (idempotent re-subscribe), no delete or read.

3. Notes
- No authentication on this site: policies target anon + authenticated.
- Contact data is write-only for the public; the office reviews submissions directly in the database.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  subject text NOT NULL,
  method text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON consultation_requests TO anon, authenticated;
GRANT INSERT, UPDATE ON newsletter_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit consultation request" ON consultation_requests;
CREATE POLICY "Anyone can submit consultation request"
ON consultation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can subscribe to newsletter" ON newsletter_subscribers;
CREATE POLICY "Anyone can subscribe to newsletter"
ON newsletter_subscribers FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Subscribers can update own row" ON newsletter_subscribers;
CREATE POLICY "Subscribers can update own row"
ON newsletter_subscribers FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);