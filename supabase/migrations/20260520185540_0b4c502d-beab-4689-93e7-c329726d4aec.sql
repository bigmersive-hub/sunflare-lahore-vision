-- Sun Wheel: prize status enum
DO $$ BEGIN
  CREATE TYPE public.sun_wheel_status AS ENUM ('pending', 'claimed', 'expired');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Sun Wheel spins table
CREATE TABLE IF NOT EXISTS public.sun_wheel_spins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone text NOT NULL UNIQUE,
  prize_key text NOT NULL,
  prize_label text NOT NULL,
  code text NOT NULL UNIQUE,
  status public.sun_wheel_status NOT NULL DEFAULT 'pending',
  ip text,
  created_at timestamptz NOT NULL DEFAULT now(),
  claimed_at timestamptz,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '60 days')
);

CREATE INDEX IF NOT EXISTS idx_sun_wheel_spins_created ON public.sun_wheel_spins (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sun_wheel_spins_ip_created ON public.sun_wheel_spins (ip, created_at DESC);

ALTER TABLE public.sun_wheel_spins ENABLE ROW LEVEL SECURITY;

-- Admins: full access
CREATE POLICY "Admins can view all spins"
  ON public.sun_wheel_spins FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update spins"
  ON public.sun_wheel_spins FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete spins"
  ON public.sun_wheel_spins FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- No public INSERT/SELECT — all writes go through the edge function using the service role key.