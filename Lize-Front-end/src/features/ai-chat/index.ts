export const streamAiChat = async(
    message:string,
    onChunk:(text:string)=>void
)=>{
    const token = localStorage.getItem('token') ?? ''
    const response = await fetch('http://localhost:3000/api/ai',{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
          Authorization: `Bearer ${token}`,
        },
        body:JSON.stringify({message})
    })
    if(!response.body) return
    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    while(true){
        const {done, value} = await reader.read()
        if(done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n\n')

        for(const line of lines){
            if(!line.startsWith('data: ')) continue
            const data = line.replace('data: ','').trim()
              if (data === '[DONE]') return
              try{
                const parsed = JSON.parse(data)
                if(parsed.content) onChunk(parsed.content)
              }catch{
            
            }
        }
    }
}