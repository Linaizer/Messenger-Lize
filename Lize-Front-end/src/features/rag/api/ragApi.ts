import axiosInstance from "../../../shared/api/axios";
export const addKnowledge = async(text:string)=>{
 const response = await axiosInstance.post('/rag/add',{text})   
 return response.data
}

export const askRag = async (question: string) => {
  const response = await axiosInstance.post('/rag/ask', { question })
  return response.data
}