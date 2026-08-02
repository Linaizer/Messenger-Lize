import { useState } from 'react'
import { addKnowledge, askRag } from '../api/ragApi'

const RagChat = () => {
  const [knowledge, setKnowledge] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [usedChunks, setUsedChunks] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  const handleAddKnowledge = async () => {
    if (!knowledge.trim()) return
    setStatus('Adding...')
    const res = await addKnowledge(knowledge)
    setStatus(`Added ${res.chunksAdded} chunk(s)`)
    setKnowledge('')
  }

  const handleAsk = async () => {
    if (!question.trim()) return
    setLoading(true)
    setAnswer('')
    const res = await askRag(question)
    setAnswer(res.answer)
    setUsedChunks(res.usedChunks)
    setLoading(false)
  }

  return (
    <div className="h-full bg-gray-100 dark:bg-slate-600 flex flex-col p-4 overflow-y-auto">
      <div className="font-semibold text-lg mb-4 pb-2 border-b border-gray-300 dark:border-gray-500 text-gray-900 dark:text-white">
        Knowledge Base (RAG)
      </div>

      <div className="mb-6">
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Add knowledge:</p>
        <textarea
          value={knowledge}
          onChange={(e) => setKnowledge(e.target.value)}
          placeholder="Paste some text to add to the knowledge base..."
          className="w-full h-24 border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg px-4 py-2 resize-none"
        />
        <button
          onClick={handleAddKnowledge}
          className="mt-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          Add
        </button>
        {status && <span className="ml-3 text-sm text-gray-600 dark:text-gray-300">{status}</span>}
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Ask a question:</p>
        <div className="flex gap-2">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            placeholder="Ask about your knowledge..."
            className="flex-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg px-4 py-2"
          />
          <button
            onClick={handleAsk}
            disabled={loading}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            Ask
          </button>
        </div>
      </div>

 
      {loading && <p className="text-gray-500">Thinking...</p>}
      {answer && (
        <div className="bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg p-3 mb-2 shadow-sm whitespace-pre-wrap">
          {answer}
        </div>
      )}
      {usedChunks.length > 0 && (
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          <p className="font-semibold mb-1">Sources used:</p>
          {usedChunks.map((chunk, i) => (
            <p key={i} className="mb-1 italic">— {chunk.slice(0, 100)}...</p>
          ))}
        </div>
      )}
    </div>
  )
}

export default RagChat