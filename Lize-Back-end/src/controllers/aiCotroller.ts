import type { FastifyRequest, FastifyReply } from "fastify";
import { askAiService } from "../service/aiService.js";


export const askAi = async(
    request: FastifyRequest<{Body:{message:string}}>,
    reply:FastifyReply
    
)=>{
    const {message} = request.body
    const answer = await askAiService(message)
    return reply.send({answer})
}