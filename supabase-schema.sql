-- Crear tabla de contribuciones
CREATE TABLE contributions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  amount INTEGER NOT NULL,
  message TEXT DEFAULT '',
  transferred BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE contributions ENABLE ROW LEVEL SECURITY;

-- Permitir INSERT desde anon
CREATE POLICY "Allow anonymous inserts"
  ON contributions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Permitir SELECT desde anon
CREATE POLICY "Allow anonymous reads"
  ON contributions
  FOR SELECT
  TO anon
  USING (true);
