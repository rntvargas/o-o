-- DataNova MiningTech – Esquema PostgreSQL

CREATE TYPE user_role AS ENUM ('COMMUNITY', 'COMPANY', 'MEDIATOR', 'ADMIN');
CREATE TYPE severity_level AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');
CREATE TYPE agreement_status AS ENUM ('PENDING', 'ACTIVE', 'FULFILLED', 'BREACHED');

-- Usuarios
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role user_role NOT NULL,
  language TEXT NOT NULL DEFAULT 'es', -- 'es' | 'qu' | 'ay'
  zone_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Zonas geográficas (comunidades y minas)
CREATE TABLE zones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- 'community' | 'mining_area'
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  region TEXT DEFAULT 'Puno'
);

-- Quejas de comunidades
CREATE TABLE complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  zone_id UUID REFERENCES zones(id),
  text_original TEXT NOT NULL,
  language TEXT NOT NULL, -- idioma original de la queja
  text_es TEXT, -- traducción al español
  severity severity_level,
  topics TEXT[],
  requires_immediate_attention BOOLEAN DEFAULT false,
  ai_summary TEXT,
  status TEXT DEFAULT 'OPEN', -- 'OPEN' | 'IN_PROGRESS' | 'RESOLVED'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Acuerdos entre empresa y comunidad
CREATE TABLE agreements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  company_id UUID REFERENCES users(id),
  zone_id UUID REFERENCES zones(id),
  status agreement_status DEFAULT 'PENDING',
  deadline DATE,
  evidence_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Mensajes del chat mediado
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES users(id),
  zone_id UUID REFERENCES zones(id),
  text_original TEXT NOT NULL,
  language TEXT NOT NULL,
  text_es TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Datos de monitoreo ambiental
CREATE TABLE environmental_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  zone_id UUID REFERENCES zones(id),
  type TEXT NOT NULL, -- 'water_quality' | 'air_quality' | 'mercury_level'
  value DECIMAL,
  unit TEXT,
  source TEXT, -- 'sensor' | 'community_report' | 'satellite'
  alert BOOLEAN DEFAULT false,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alertas tempranas
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  zone_id UUID REFERENCES zones(id),
  severity severity_level NOT NULL,
  message TEXT NOT NULL,
  complaint_id UUID REFERENCES complaints(id),
  acknowledged_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
