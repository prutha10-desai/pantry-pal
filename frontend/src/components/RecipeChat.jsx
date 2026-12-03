import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { ChefHat, Send, Lightbulb, AlertCircle } from 'lucide-react'
import { getApiBase } from '../apiBase'
import { Button, Input, Accent, Sticker, Notice } from './ui'

const API_BASE = getApiBase()

export default function RecipeChat({ recipe }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [currentRecipe, setCurrentRecipe] = useState(recipe)
  const chatEndRef = useRef(null)

  useEffect(() => {
    if (recipe) {
      setCurrentRecipe(recipe)
      loadChatMessages()
    }
  }, [recipe])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const loadChatMessages = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get(
        `${API_BASE}/recipe-chat/${recipe._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setMessages(response.data.messages || [])
    } catch (err) {
      console.error('Failed to load chat messages:', err)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!input.trim() || !recipe) return

    setError('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(
        `${API_BASE}/recipe-chat`,
        {
          generatedRecipeId: recipe._id,
          message: input
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      const newMessage = response.data.message
      setMessages(prev => [...prev, newMessage])

      // If recipe was modified, update it
      if (response.data.updatedRecipe) {
        setCurrentRecipe(prev => ({
          ...prev,
          ...response.data.updatedRecipe
        }))
      }

      setInput('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  if (!recipe) {
    return (
      <div className="rounded-[28px] border-2 border-ink bg-paper p-8 text-center shadow-hard">
        <p className="text-muted">Generate a recipe first to chat about it</p>
      </div>
    )
  }

  return (
    <section aria-labelledby="chef-chat-heading" className="flex flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-paper shadow-hard-lg">
      {/* Header */}
      <div className="flex items-center gap-3 border-b-2 border-ink bg-blush px-5 py-4">
        <Sticker icon={ChefHat} tone="bg-paper" size="md" />
        <div>
          <h3 id="chef-chat-heading" className="font-display text-2xl font-black leading-tight tracking-headline">
            Ask the <Accent>chef</Accent>
          </h3>
          <p className="mono-label text-[10px]">Questions or changes</p>
        </div>
      </div>

      {/* Current Recipe Display */}
      <div className="border-b-2 border-ink px-5 py-4">
        <h4 className="font-bold leading-tight">{currentRecipe.name}</h4>
        <p className="mono-label mt-1 text-[10px] text-muted">
          Time: {currentRecipe.time} · Level: {currentRecipe.level} · Diet: {currentRecipe.diet}
        </p>
        <details className="mt-2 text-sm">
          <summary className="inline-flex min-h-[44px] cursor-pointer items-center font-semibold underline-offset-4 hover:underline">
            Ingredients ({currentRecipe.ingredients?.length || 0})
          </summary>
          <ul className="mt-1 list-inside list-disc space-y-1 text-muted">
            {currentRecipe.ingredients?.map((ing, idx) => (
              <li key={idx}>{ing}</li>
            ))}
          </ul>
        </details>
      </div>

      {/* Chat Messages */}
      <div className="custom-scrollbar max-h-[400px] min-h-[200px] space-y-3 overflow-y-auto bg-cream p-4" aria-live="polite">
        {messages.length === 0 && (
          <p className="py-8 text-center text-sm text-muted">
            Ask questions about the recipe or request modifications
          </p>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl border-2 border-ink px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'rounded-br-md bg-ink text-cream'
                  : 'rounded-bl-md bg-paper text-ink'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-md border-2 border-ink bg-paper px-4 py-2.5 text-sm">
              Thinking...
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      <div className="border-t-2 border-ink p-4">
        {error && (
          <Notice icon={AlertCircle} className="mb-3">{error}</Notice>
        )}

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            label="Message the chef"
            hideLabel
            pill
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about recipe or request changes..."
            className="flex-1"
            inputClassName="text-sm"
          />
          <Button type="submit" disabled={loading || !input.trim()} className="px-5" aria-label="Send">
            <Send strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Send</span>
          </Button>
        </form>

        <p className="mt-3 flex items-start gap-1.5 text-xs text-muted">
          <Lightbulb strokeWidth={1.75} className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Tip: Ask to "change", "modify", or "replace" ingredients/steps
        </p>
      </div>
    </section>
  )
}
