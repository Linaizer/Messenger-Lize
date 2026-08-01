import type { FastifyRequest, FastifyReply } from "fastify";
import { askAiStreamService } from "../service/aiService.js";

interface ChatMessage {
    role: 'user' | 'assistant'
    content: string
}

export const askAi = async (
    request: FastifyRequest<{ Body: { messages: ChatMessage[] } }>,
    reply: FastifyReply
) => {
    const { messages } = request.body   
    reply.raw.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': 'http://localhost:5173',
    })
    const stream = await askAiStreamService(messages)
    
    for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || ''
        if (content) {
            reply.raw.write(`data: ${JSON.stringify({ content })}\n\n`)
        }
    }
    reply.raw.write('data: [DONE]\n\n')
    reply.raw.end()
}