// Traducciones base para la app móvil
// Quechua: variante sureña (Puno), Aymara: variante Puno-Bolivia

export const translations = {
  es: {
    reportComplaint: 'Reportar queja',
    viewAlerts: 'Ver alertas',
    agreements: 'Acuerdos',
    monitoring: 'Monitoreo ambiental',
    send: 'Enviar',
    complaintPlaceholder: 'Describe el problema en tu comunidad...',
    thankYou: 'Tu reporte fue enviado. Gracias por tu voz.',
  },
  qu: {
    reportComplaint: 'Rimay qhawarichiy',
    viewAlerts: 'Alerta rikarichiy',
    agreements: 'Acuerdos',
    monitoring: "Pachamama qhawachiy",
    send: 'Kachaiy',
    complaintPlaceholder: 'Aylluykipi ima pasasqanta willaway...',
    thankYou: 'Willayniyki chayarirqan. Sulpayki.',
  },
  ay: {
    reportComplaint: 'Aruskipt\'asiña',
    viewAlerts: 'Alerta uñjañа',
    agreements: 'Acuerdos',
    monitoring: 'Pachamama uñjaña',
    send: 'Apaña',
    complaintPlaceholder: 'Ayllunkiir kunats pasxatasa willt\'ama...',
    thankYou: 'Willt\'awimä jutiri. Yuspagara.',
  },
} as const

export type SupportedLanguage = keyof typeof translations
