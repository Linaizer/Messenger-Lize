import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export const askAiStreamService = async (messages: ChatMessage[]) => {
  const stream = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: 'Ты — дружелюбный ассистент в мессенджере Lize. Отвечай понятно и по делу.' },
      ...messages,  
    ],
    model: 'llama-3.3-70b-versatile',
    stream: true,
  })
  return stream
}