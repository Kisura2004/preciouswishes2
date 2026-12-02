-- Separate Wedding E-Invitation System Schema
-- Strictly isolated from PreciousWishes free e-cards (`public.cards`)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.weddings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  couple_names text NOT NULL DEFAULT '',
  event_date text NOT NULL DEFAULT '',
  event_time text NOT NULL DEFAULT '',
  venue_name text NOT NULL DEFAULT '',
  venue_address text NOT NULL DEFAULT '',
  venue_map_url text NOT NULL DEFAULT '',
  dress_code text NOT NULL DEFAULT '',
  welcome_message text NOT NULL DEFAULT '',
  schedule jsonb NOT NULL DEFAULT '[]'::jsonb,
  design_theme text NOT NULL DEFAULT 'ivory-letterpress',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_weddings_slug_lower
  ON public.weddings (lower(slug));

CREATE TABLE IF NOT EXISTS public.wedding_guests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id uuid NOT NULL REFERENCES public.weddings(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  table_number text NOT NULL,
  seat_count integer NOT NULL DEFAULT 1 CHECK (seat_count >= 1),
  guest_group text NOT NULL DEFAULT '',
  rsvp_status text NOT NULL DEFAULT 'pending' CHECK (rsvp_status IN ('pending', 'attending', 'declined')),
  attending_count integer NOT NULL DEFAULT 0 CHECK (attending_count >= 0),
  dietary_notes text NOT NULL DEFAULT '',
  guest_message text NOT NULL DEFAULT '',
  rsvp_updated_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_wedding_guests_lookup
  ON public.wedding_guests (wedding_id, lower(full_name));

-- Enable Row Level Security with no public select-all policies.
-- All guest searches and RSVP / admin operations run exclusively through
-- server-side routes using SUPABASE_SERVICE_ROLE_KEY.
ALTER TABLE public.weddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_guests ENABLE ROW LEVEL SECURITY;

-- Add configurable opening cover mode ('pattern' default vs 'image' custom cover photo)
ALTER TABLE public.weddings
  ADD COLUMN IF NOT EXISTS cover_mode text NOT NULL DEFAULT 'pattern';

ALTER TABLE public.weddings
  ADD COLUMN IF NOT EXISTS cover_image_url text NOT NULL DEFAULT '';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'weddings_cover_mode_check'
  ) THEN
    ALTER TABLE public.weddings
      ADD CONSTRAINT weddings_cover_mode_check CHECK (cover_mode IN ('pattern', 'image'));
  END IF;
END $$;
