import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export type SeverityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export interface SentimentResult {
  severity: SeverityLevel
  topics: string[]
  requiresImmediateAttention: boolean
  summary: string
}

export async function analyzeComplaint(text: string): Promise<SentimentResult> {
  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 512,
    system: `Eres un analizador de conflictos socioambientales mineros en Perú.
Analiza quejas de comunidades campesinas quechuas y aymaras.
Responde SIEMPRE en JSON válido con la estructura exacta indicada.`,
    messages: [
      {
        role: 'user',
        content: `Analiza esta queja y devuelve JSON con esta estructura:
{
  "severity": "LOW|MEDIUM|HIGH|CRITICAL",
  "topics": ["contaminación"|"empleo"|"acuerdos incumplidos"|"violencia"|"agua"|"tierras"],
  "requiresImmediateAttention": true|false,
  "summary": "resumen en 1 oración"
}

Criterios de severidad:
- LOW: queja informativa, sin urgencia
- MEDIUM: problema que puede escalar en semanas
- HIGH: riesgo de protesta en días
- CRITICAL: violencia inminente o en curso

Queja: ${text}`,
      },
    ],
  })

  const block = message.content[0]
  if (block.type !== 'text') throw new Error('Unexpected response type')
  return JSON.parse(block.text) as SentimentResult
}
