CREATE TABLE IF NOT EXISTS public.card_unlocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id TEXT NOT NULL,
  feature_key TEXT NOT NULL,
  claim_nonce TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'unlocked', 'consumed')),
  provider TEXT NOT NULL DEFAULT 'hilltop_vast',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  unlocked_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_card_unlocks_draft_feature
  ON public.card_unlocks (draft_id, feature_key);

CREATE INDEX IF NOT EXISTS idx_card_unlocks_claim_nonce
  ON public.card_unlocks (claim_nonce);

ALTER TABLE public.card_unlocks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS card_unlocks_select_public ON public.card_unlocks;
CREATE POLICY card_unlocks_select_public
  ON public.card_unlocks
  FOR SELECT
  TO anon, authenticated
  USING (true);
