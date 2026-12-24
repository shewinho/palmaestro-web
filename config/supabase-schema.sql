-- ============================================================================
-- PA'L MAESTRO · ESQUEMA SUPABASE v2 (CUENTAS, CHAVALIT@ 3D PORTABLE, FOTO, FIRMA Y COLECCION)
-- Copia y pega TODO este archivo en: Supabase -> SQL Editor -> New query -> Run
-- Es idempotente: puedes correrlo en un proyecto nuevo o sobre uno ya existente.
-- ============================================================================

-- 1. PERFILES Y CARNET OFICIAL DEL MESÓN
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  member_number bigserial UNIQUE NOT NULL,
  username text UNIQUE,
  nickname text NOT NULL DEFAULT 'Maestro del Mesón',
  specialty text NOT NULL DEFAULT 'Maestro Chasquilla',
  city text NOT NULL DEFAULT 'Chile',
  instagram_handle text DEFAULT '',
  avatar_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  avatar_photo text DEFAULT '',
  signature_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  interests_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  inventory_json jsonb NOT NULL DEFAULT '{"badges":["fundador_2027"],"items":["pack_base","mate_clasico"],"points":100}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Migraciones seguras si la tabla profiles ya existía en v1
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS username text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_photo text DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS signature_json jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS interests_json jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS inventory_json jsonb NOT NULL DEFAULT '{"badges":["fundador_2027"],"items":["pack_base","mate_clasico"],"points":100}'::jsonb;

-- Índice único case-insensitive para @username
CREATE UNIQUE INDEX IF NOT EXISTS profiles_username_lower_uidx
  ON public.profiles (lower(username))
  WHERE username IS NOT NULL AND length(trim(username)) > 0;

-- Validar formato limpio de username (3-20 caracteres: letras, números, punto, guión, guión bajo)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'profiles_username_format_chk'
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_username_format_chk
      CHECK (username IS NULL OR username ~ '^[a-z0-9._-]{3,20}$');
  END IF;
END $$;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Trigger automático para mantener updated_at y normalizar username en minúsculas
CREATE OR REPLACE FUNCTION public.pm_touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  IF NEW.username IS NOT NULL THEN
    NEW.username = lower(trim(NEW.username));
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.pm_touch_updated_at();

-- 2. RECURSOS EXCLUSIVOS (SOLO VISIBLES CON CUENTA PA'L MAESTRO)
CREATE TABLE IF NOT EXISTS public.exclusive_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category text NOT NULL DEFAULT 'Obra y Terreno',
  description text NOT NULL,
  format_badge text NOT NULL DEFAULT 'Excel .xls',
  download_url text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 10,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.exclusive_resources ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "resources_auth_select" ON public.exclusive_resources;
CREATE POLICY "resources_auth_select"
  ON public.exclusive_resources FOR SELECT
  TO authenticated
  USING (is_active = true);

INSERT INTO public.exclusive_resources (slug, title, category, description, format_badge, download_url, sort_order)
VALUES
  (
    'tarifario-excel-pro',
    'Pack Tarifario + Presupuesto Automático 2027',
    'Obra y Presupuestos',
    'Acceso directo a las planillas con fórmulas, ajuste por zona geográfica e IVA automático para mandar presupuestos serios.',
    'Excel .xls',
    'https://www.palmaestro.xyz/p/tarifario.html',
    1
  ),
  (
    'checklist-cubicacion-obra',
    'Suite Cubicación 7-en-1 + Modo Sin Señal',
    'Chasquillería',
    'Instala la versión offline completa con dosificación IDIEM 25 kg, techos con traslapes, Metalcon y enfierradura SVG.',
    'PWA Offline',
    'https://shewinho.github.io/palmaestro-web/app/',
    2
  ),
  (
    'kit-creador-meson',
    'Kit Creador: Mesón Gráfico + Pa´l Sub + Pa´l Cuadro',
    'Creadores',
    'Atajo directo al trío de herramientas de gráfica, subtítulos sin marca de agua y pósters 300 DPI.',
    'Suite Web',
    'https://www.palmaestro.xyz/p/meson-grafico.html',
    3
  ),
  (
    'fichas-ferreteria-chile',
    'Guía de Bolsillo: 24 Fichas NCh y Cómo Pedir en Ferretería',
    'Normativa Chile',
    'Formatos comerciales reales, precios de referencia 2026–2027 y errores típicos que te ahorran plata en obra.',
    '24 Fichas',
    'https://www.palmaestro.xyz/p/glosario.html',
    4
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. CONCURSOS Y SORTEOS DEL MESÓN
CREATE TABLE IF NOT EXISTS public.contests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  prize text NOT NULL,
  description text NOT NULL,
  ends_at timestamptz NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "contests_public_read" ON public.contests;
CREATE POLICY "contests_public_read"
  ON public.contests FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE TABLE IF NOT EXISTS public.contest_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contest_id uuid NOT NULL REFERENCES public.contests(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  member_number bigint NOT NULL,
  nickname text NOT NULL,
  instagram_handle text DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (contest_id, user_id)
);

ALTER TABLE public.contest_entries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "entries_select_own" ON public.contest_entries;
CREATE POLICY "entries_select_own"
  ON public.contest_entries FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "entries_insert_own" ON public.contest_entries;
CREATE POLICY "entries_insert_own"
  ON public.contest_entries FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

INSERT INTO public.contests (slug, title, prize, description, ends_at, is_active)
VALUES (
  'sorteo-fundadores-meson-2027',
  'Sorteo Fundadores del Carnet Pa´l Maestro',
  'Kit Chasquilla de La Ferre de Julio + Insignia Fundador',
  'Crea tu Chavalit@ 3D, saca tu Carnet del Mesón con tu firma única y participa en 1 clic. Sin comentarios spam: tu número de socio es tu boleto.',
  now() + interval '30 days',
  true
)
ON CONFLICT (slug) DO NOTHING;

-- 4. RPCs SEGURAS PARA DISPONIBILIDAD DE @USUARIO, PERFIL PUBLICO PORTABLE Y ESTADISTICAS

-- 4A. Comprobar si un @username está disponible (sin exponer correos ni perfiles privados)
CREATE OR REPLACE FUNCTION public.pm_check_username(p_username text)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE lower(username) = lower(trim(p_username))
  );
$$;

GRANT EXECUTE ON FUNCTION public.pm_check_username(text) TO anon, authenticated;

-- 4B. Leer perfil público portable de un Chavalit@ por @username (para juegos y otras apps de Pa'l Maestro!)
CREATE OR REPLACE FUNCTION public.pm_public_profile(p_username text)
RETURNS jsonb
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'member_number', p.member_number,
    'username', p.username,
    'nickname', p.nickname,
    'specialty', p.specialty,
    'city', p.city,
    'avatar_json', p.avatar_json,
    'avatar_photo', p.avatar_photo,
    'signature_json', p.signature_json,
    'interests_json', p.interests_json,
    'inventory_json', p.inventory_json
  )
  FROM public.profiles p
  WHERE lower(p.username) = lower(trim(p_username))
  LIMIT 1;
$$;

GRANT EXECUTE ON FUNCTION public.pm_public_profile(text) TO anon, authenticated;

-- 4C. Estadísticas globales de la comunidad
CREATE OR REPLACE FUNCTION public.pm_community_stats()
RETURNS jsonb
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'total_members', (SELECT count(*) FROM public.profiles),
    'contest_counts', COALESCE(
      (SELECT jsonb_object_agg(contest_id::text, cnt)
       FROM (SELECT contest_id, count(*) AS cnt FROM public.contest_entries GROUP BY contest_id) t),
      '{}'::jsonb
    )
  );
$$;

GRANT EXECUTE ON FUNCTION public.pm_community_stats() TO anon, authenticated;

-- 5. PERMISOS EXPLICITOS DE TABLAS Y SECUENCIAS (REQUERIDO EN PROYECTOS SUPABASE NUEVOS)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.profiles TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.profiles_member_number_seq TO authenticated;
GRANT SELECT ON TABLE public.exclusive_resources TO authenticated;
GRANT SELECT ON TABLE public.contests TO anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.contest_entries TO authenticated;

-- 6. PALCO PAL MAESTRO (SALAS PUBLICAS O CON CONTRASENA COMPARTIDAS CON CUENTA PA'L MAESTRO)
CREATE TABLE IF NOT EXISTS public.palco_rooms (
  code text PRIMARY KEY,
  name text NOT NULL,
  kind text NOT NULL DEFAULT 'sport' CHECK (kind IN ('sport', 'cinema')),
  match_id text NOT NULL,
  match_snapshot jsonb,
  host_id text NOT NULL,
  host_nickname text NOT NULL,
  is_private boolean NOT NULL DEFAULT false,
  password text DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.palco_rooms ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "palco_rooms_read" ON public.palco_rooms;
CREATE POLICY "palco_rooms_read"
  ON public.palco_rooms FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "palco_rooms_insert" ON public.palco_rooms;
CREATE POLICY "palco_rooms_insert"
  ON public.palco_rooms FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

GRANT SELECT, INSERT ON TABLE public.palco_rooms TO anon, authenticated;
