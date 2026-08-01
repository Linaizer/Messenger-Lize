import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export const askAiStreamService = async (message: string) => {
  const stream = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: 'You are a friendly assistant on the Lize messenger. Give clear, to-the-point answers.' },
      { role: 'user', content: message },
    ],
    model: 'llama-3.3-70b-versatile',
    stream: true,  
  })
  return stream  
}