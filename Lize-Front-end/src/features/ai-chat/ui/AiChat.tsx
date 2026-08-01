import { useState } from 'react'
import { streamAiChat } from '../api/streamAiChat'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const AiChat = () => {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: input }]
    setMessages(newMessages)   
    setInput('')
    setLoading(true)

    setMessages((prev) => [...prev, { role: 'assistant', content: '' }])

    await streamAiChat(newMessages, (chunk) => {
      setMessages((prev) => {
        const updated = [...prev]
        const last = updated[updated.length - 1]
        updated[updated.length - 1] = { ...last, content: last.content + chunk }
        return updated
      })
    })

    setLoading(false)
  }

  return (
    <div className="h-full bg-gray-100 dark:bg-slate-600 flex flex-col p-4">
      <div className="font-semibold text-lg mb-4 pb-2 border-b border-gray-300 dark:border-gray-500 text-gray-900 dark:text-white">
        AI Assistant
      </div>
      <div className="flex-1 overflow-y-auto">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`rounded-lg p-3 mb-2 shadow-sm max-w-md whitespace-pre-wrap ${
              msg.role === 'user'
                ? 'bg-blue-500 text-white ml-auto'
                : 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white'
            }`}
          >
            {msg.content}
            {loading && i === messages.length - 1 && msg.role === 'assistant' && (
              <span className="animate-pulse">▊</span>
            )}
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AI..."
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white flex-1 rounded-lg px-4 py-2"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default AiChat