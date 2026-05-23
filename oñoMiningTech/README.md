# DataNova – MiningTech 🏔️
**TECH WEEKEND BOOTCAMP 2026 | INCUNALAB – Universidad Nacional del Altiplano, Puno**

---

## El Problema

> **S/ 7,440 millones** perdidos por conflictos mineros. **65%** de conflictos socioambientales ligados a minería. En Ananea: **2 meses de paralización**, 50,000 familias afectadas, **1 muerto**.

No existen mecanismos efectivos de comunicación, transparencia y resolución de conflictos entre empresas mineras y comunidades quechuas/aymaras. Cuando aparece un problema, escala a protesta → bloqueo → paralización → violencia.

---

## Pregunta Central

> **¿Cómo puede la tecnología prevenir la paralización de operaciones mineras construyendo confianza, transparencia y canales de diálogo entre empresas mineras y comunidades quechuas y aymaras?**

---

## Usuarios y Dolores

### 👤 Usuario 1 — Comunidad Quechua/Aymara
**Quién:** Familias y líderes de las 1,352 comunidades campesinas de Puno (90.7% se autoidentifica como quechua o aymara).

**Problemas:**
- No tienen información accesible en su idioma sobre el impacto ambiental de la minería.
- No existe un canal formal para reportar quejas sin tener que marchar.
- Se enteran de decisiones que afectan su territorio cuando ya es tarde.
- El río Ramis contaminado con **15 t/año de mercurio** llega al Lago Titicaca sin que nadie les avise.

**Dolores reales:**
- "Cuando queremos hablar, nadie nos escucha. Cuando marchamos, hay muertos."
- Desconfianza total hacia las empresas y el Estado.
- Barrera idiomática: los documentos técnicos son en castellano con jerga legal.

---

### 👤 Usuario 2 — Empresa Minera (Ej. Corporación Minera Ananea)
**Quién:** Gerentes de relaciones comunitarias, operadores, área legal.

**Problemas:**
- No detectan el malestar comunitario hasta que ya hay una marcha organizada.
- Pierden **US$ 9 millones/día** cuando la operación se paraliza (caso Las Bambas).
- No tienen trazabilidad de acuerdos y compromisos con comunidades.
- Gestión de quejas manual, sin sistema, sin historial.

**Dolores reales:**
- Reacción tardía: siempre apagando incendios, nunca previniendo.
- Falta de evidencia de cumplimiento ante el Estado y la comunidad.
- Incapacidad de demostrar impacto ambiental real vs. percibido.

---

### 👤 Usuario 3 — Estado / Defensoría del Pueblo / Gobierno Regional
**Quién:** Mediadores, funcionarios de PCM, Defensoría, Gobierno Regional Puno.

**Problemas:**
- No tienen datos en tiempo real del nivel de conflictividad por zona.
- Llegan a mediar cuando la situación ya es violenta.
- Los acuerdos firmados no tienen seguimiento verificable.
- 580 bloqueos en el corredor minero (2016–2023) sin sistema de alerta temprana.

**Dolores reales:**
- Mediación reactiva, no preventiva.
- Sin datos confiables para tomar decisiones de política pública.

---

## Solución: Plataforma Puente

**Puente** — Plataforma digital multilingüe (español, quechua, aymara) que conecta comunidades, empresas y Estado para prevenir conflictos mineros mediante diálogo temprano, transparencia ambiental y trazabilidad de acuerdos.

### Funcionalidades Core
| Módulo | Para quién | Qué resuelve |
|--------|-----------|--------------|
| App móvil comunitaria (offline-first) | Comunidad | Reportar quejas, ver alertas ambientales, en quechua/aymara |
| Panel de alertas tempranas | Empresa + Estado | Detectar escalada de conflicto antes de la marcha |
| Monitor ambiental en tiempo real | Comunidad + Estado | Datos de calidad de agua/aire en el territorio |
| Trazabilidad de acuerdos | Empresa + Comunidad | Registro inmutable de compromisos y cumplimiento |
| Chat mediado multilingüe | Todos | Diálogo directo con traducción automática |

---

## Stack Tecnológico

| Capa | Tecnología | Por qué |
|------|-----------|---------|
| **App Móvil** | React Native + Expo | iOS + Android, soporte offline, acceso en zonas sin señal |
| **Web Portal** | React.js + Vite + Tailwind | Dashboard para empresa y Estado |
| **Backend API** | Node.js + Express + TypeScript | API REST rápida, escalable |
| **Base de Datos** | PostgreSQL + Redis | Relacional para acuerdos; cache para alertas en tiempo real |
| **Traducción IA** | Claude API (claude-sonnet-4-6) | Traducción español ↔ quechua/aymara + análisis de sentimiento |
| **Mapas** | Leaflet.js + OpenStreetMap | Visualización de zonas de conflicto sin costo |
| **Tiempo Real** | Socket.io | Alertas push de incidentes en vivo |
| **Autenticación** | JWT + bcrypt | Roles: comunero, empresa, mediador |
| **Almacenamiento** | Cloudinary / S3 | Fotos de evidencia ambiental |
| **Deploy** | Railway (backend) + Vercel (web) | Gratis para MVP, deploy en minutos |
| **CI/CD** | GitHub Actions | Tests y deploy automático |

---

## Estructura del Repositorio

```
DataNova-MiningTech/
├── apps/
│   ├── mobile/              # App React Native (comunidades)
│   └── web/                 # Portal React.js (empresa + Estado)
├── backend/
│   ├── src/
│   │   ├── routes/          # Endpoints REST
│   │   ├── services/
│   │   │   ├── translation/ # Claude API: español ↔ quechua/aymara
│   │   │   ├── notifications/ # Socket.io + alertas push
│   │   │   └── monitoring/  # Datos ambientales
│   │   ├── models/          # Esquemas PostgreSQL
│   │   └── middleware/      # Auth JWT, validación
│   └── package.json
├── ai/
│   ├── translation/         # Prompts y wrappers Claude API
│   └── sentiment/           # Análisis de sentimiento de quejas
├── docs/
│   └── architecture/        # Diagramas y decisiones técnicas
├── infra/
│   └── docker/              # Docker Compose para desarrollo local
├── .github/
│   └── workflows/           # CI/CD GitHub Actions
└── README.md
```

---

## Impacto

- **Social:** 90.7% de Puno excluido de decisiones sobre su territorio → incluido con voz propia.
- **Económico:** Prevenir 1 día de paralización = S/ 280 millones ahorrados.
- **Ambiental:** Monitoreo participativo del río Ramis y zonas de extracción.

---

*DataNova | MiningTech | TECH WEEKEND BOOTCAMP 2026 | INCUNALAB – UNA Puno*
