import type { FastifyPluginAsync } from 'fastify'
import { authenticate } from '../middleware/authenticate.js'
import { askAi } from '../controllers/aiCotroller.js'

const aiRoute: FastifyPluginAsync = async (fastify) => {
  fastify.post<{ Body: { message: string } }>('/', { preHandler: [authenticate] }, askAi)
}

export default aiRoute