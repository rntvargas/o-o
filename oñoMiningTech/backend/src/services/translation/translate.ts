import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

type Language = 'es' | 'qu' | 'ay'

const LANG_NAMES: Record<Language, string> = {
  es: 'español',
  qu: 'quechua (variante sureña, Puno)',
  ay: 'aymara (variante Puno–Bolivia)',
}

export async function translate(text: string, from: Language, to: Language): Promise<string> {
  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: `Eres un traductor especializado en lenguas indígenas andinas.
Traduce de manera precisa y culturalmente apropiada.
Mantén el tono original. Si hay términos técnicos ambientales o mineros,
explícalos con vocabulario comprensible para comunidades campesinas.`,
    messages: [
      {
        role: 'user',
        content: `Traduce el siguiente texto de ${LANG_NAMES[from]} a ${LANG_NAMES[to]}.
Responde SOLO con la traducción, sin explicaciones adicionales.

Texto: ${text}`,
      },
    ],
  })

  const block = message.content[0]
  if (block.type !== 'text') throw new Error('Unexpected response type')
  return block.text
}
