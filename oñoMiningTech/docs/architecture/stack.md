# Decisiones de Arquitectura – DataNova

## Por qué React Native para la app móvil
Las comunidades quechuas/aymaras en zonas remotas como Ananea (5,200 msnm) tienen conectividad intermitente.
React Native + Expo permite builds iOS/Android desde un solo codebase y soporte **offline-first** con AsyncStorage.

## Por qué Claude API para traducción
No existe una API de traducción confiable para quechua y aymara en Google Translate o DeepL.
Claude (claude-sonnet-4-6) con prompts especializados es la opción más viable para obtener traducciones contextuales
en idiomas indígenas para un MVP de bootcamp.

## Por qué PostgreSQL + Redis
- PostgreSQL: acuerdos, quejas y usuarios requieren integridad relacional.
- Redis: alertas tempranas y datos de monitoreo ambiental necesitan latencia < 100ms.

## Por qué Railway + Vercel
Deploy en < 5 minutos, tier gratuito suficiente para demo. Sin configuración de infraestructura.

## Flujo de datos de alerta temprana
```
Comunero reporta queja (app móvil)
  → Backend clasifica severidad (Claude API sentiment)
  → Si severidad >= ALTA: Socket.io emite alerta en tiempo real
  → Dashboard empresa + mediador reciben notificación
  → Se abre canal de diálogo mediado
```

## Roles de usuario
| Rol | Acceso |
|-----|--------|
| `COMMUNITY` | App móvil: reportar quejas, ver alertas, chat |
| `COMPANY` | Web: dashboard alertas, gestión acuerdos, chat |
| `MEDIATOR` | Web: todos los datos, mediación entre partes |
| `ADMIN` | Web: administración de usuarios y zonas |
