import { prisma } from '../db/prisma.js'
import { getEmbedding } from './embeddingService.js'   

const chunkText = (text: string, chunkSize = 300): string[] => {
  const sentences = text.split(/(?<=[.!?])\s+/)
  const chunks: string[] = []
  let current = ''

  for (const sentence of sentences) {
    if ((current + sentence).length > chunkSize && current) {
      chunks.push(current.trim())
      current = ''
    }
    current += sentence + ' '
  }
  if (current.trim()) chunks.push(current.trim())
  return chunks
}

export const addKnowledge = async (text: string) => {
  const chunks = chunkText(text)

  for (const chunk of chunks) {
    const embedding = await getEmbedding(chunk)
    const vectorString = `[${embedding.join(',')}]`
    await prisma.$executeRaw`
      INSERT INTO knowledge (content, embedding)
      VALUES (${chunk}, ${vectorString}::vector)
    `
  }

  return { chunksAdded: chunks.length }
}