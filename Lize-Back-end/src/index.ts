import 'dotenv/config'
import Fastify from 'fastify'
import chatRoutes from './routes/chatRoutes.js'
import authRoute from './routes/authRoutes.js'
import messageRoute from './routes/messageRoute.js'
import fp from 'fastify-plugin'
import jwt from "@fastify/jwt"
import WebSocket  from  '@fastify/websocket'
import cors from '@fastify/cors'
import wsRoutes from './routes/wsRoute.js'
import { userRoutes } from './routes/userRoute.js'
import aiRoute from './routes/aiRoute.js'
import { getEmbedding } from './service/embeddingService.js'
import { addKnowledge } from './service/knowledgeService.js'
import { askWithRag } from './service/ragService.js'

const app = Fastify()
app.register(cors, {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH']
})
app.register(fp(jwt), { secret: process.env.JWT_SECRET! })
app.register(chatRoutes, { prefix: '/api/chats' })
app.register(authRoute, { prefix: '/api/auth' })
app.register(messageRoute, { prefix: '/api/chats/:chatId/messages' })
app.register(WebSocket )
app.register(wsRoutes, {prefix:'/chat/ws'})
app.register(userRoutes,{prefix:'/api/users'})
app.register(aiRoute, { prefix: '/api/ai' })
app.get('/test-embedding', async () => {
  const vec = await getEmbedding('Привет, как дела?')
  return { length: vec.length, first5: vec.slice(0, 5) }
})
app.post<{ Body: { text: string } }>('/rag/add', async (request) => {
  return await addKnowledge(request.body.text)
})
app.post<{ Body: { question: string } }>('/rag/ask', async (request) => {
  return await askWithRag(request.body.question)
})

app.listen({ port: 3000 }, () => {
  console.log('Server running on port 3000')
})