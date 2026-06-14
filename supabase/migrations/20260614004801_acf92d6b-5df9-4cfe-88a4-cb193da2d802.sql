
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS assessment_score INTEGER,
  ADD COLUMN IF NOT EXISTS placement_level TEXT,
  ADD COLUMN IF NOT EXISTS recommended_start_lesson TEXT;

CREATE TABLE IF NOT EXISTS public.placement_assessments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  specialization TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  percentage NUMERIC NOT NULL,
  placement_level TEXT NOT NULL,
  recommended_start_lesson TEXT NOT NULL,
  strengths TEXT[] NOT NULL DEFAULT '{}',
  weaknesses TEXT[] NOT NULL DEFAULT '{}',
  answers JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON public.placement_assessments TO authenticated;
GRANT ALL ON public.placement_assessments TO service_role;

ALTER TABLE public.placement_assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "assessments_select_own_or_admin" ON public.placement_assessments
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "assessments_insert_own" ON public.placement_assessments
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "assessments_update_own" ON public.placement_assessments
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_placement_assessments_user
  ON public.placement_assessments(user_id, created_at DESC);
