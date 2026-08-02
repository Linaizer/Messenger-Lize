import Groq from 'groq-sdk'
import { prisma } from '../db/prisma.js'
import { getEmbedding } from './embeddingService.js'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export const askWithRag = async(question:string)=>{
    const  questionEmbedding  = await getEmbedding(question)
     const vectorString = `[${questionEmbedding.join(',')}]`

      const results = await prisma.$queryRaw<{ content: string }[]>`
    SELECT content
    FROM knowledge
    ORDER BY embedding <-> ${vectorString}::vector
    LIMIT 3
  `

    const context = results.map(r => r.content).join('\n\n')

     const completion = await groq.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `Отвечай на вопрос, используя ТОЛЬКО этот контекст. Если ответа нет в контексте — скажи, что не знаешь.\n\nКонтекст:\n${context}`,
      },
      { role: 'user', content: question },
    ],
    model: 'llama-3.3-70b-versatile',
  })

  return {
    answer: completion.choices[0]?.message.content,
    usedChunks: results.map(r => r.content),
  }
}
