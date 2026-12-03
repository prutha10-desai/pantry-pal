import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, Volume2, VolumeX, Bot, User, ChefHat, Sparkles } from 'lucide-react'
import { getApiBase } from '../apiBase'
import { Accent, Sticker } from './ui'

const API_BASE = getApiBase()

export default function ChatBot({ user }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Bonjour${user ? ' ' + user.name : ''}! I'm your AI Chef. Ask me anything about cooking, recipes, or ingredients!`
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [error, setError] = useState('')
  const chatEndRef = useRef(null)
  const recognitionRef = useRef(null)

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onstart = () => {
        setIsListening(true)
        setError('')
      }

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setIsListening(false)
        // Optional: auto-send
        // sendMessage(transcript) 
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setError('Could not hear you properly. Please try again.')
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const toggleListening = () => {
    if (!recognitionRef.current) {
        setError("Voice input not supported in this browser.")
        return
    }
    if (isListening) {
      recognitionRef.current.stop()
    } else {
      recognitionRef.current.start()
    }
  }

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 1.0
      utterance.pitch = 1.0
      utterance.volume = 1.0
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const sendMessage = async (e) => {
    if (e) e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setInput('')
    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('token')
      // Determine endpoint based on context if we had one, but stick to general chat for now
      const response = await axios.post(
        `${API_BASE}/chat`, 
        { message: userMessage },
        { headers: { Authorization: `Bearer ${token}` } } // sending token just in case
      )

      const aiResponse = response.data.response || "I'm sorry, I couldn't cook up a response."
      
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
      speakText(aiResponse)
    } catch (err) {
      console.error('Chat error:', err)
      setError('Failed to get response from the chef.')
      if (err.response?.status === 403) {
          setError('Session expired. Please login again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative mx-auto flex h-[calc(100vh-160px)] max-w-5xl flex-col">
      {/* Header Area */}
      <div className="mb-6 text-center">
          <Sticker icon={ChefHat} tone="bg-saffron" size="lg" className="mb-3 -rotate-6" />
          <h2 className="font-display text-4xl font-black tracking-headline">Sous Chef <Accent>AI</Accent></h2>
          <p className="mt-1 text-sm text-muted">Expert culinary advice at your fingertips</p>
      </div>

      {/* Chat Messages Area */}
      <div className="custom-scrollbar flex-1 space-y-5 overflow-y-auto rounded-[28px] border-2 border-ink bg-paper p-4 shadow-hard" aria-live="polite">
         <AnimatePresence initial={false}>
            {messages.map((msg, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                    <div className={`flex max-w-[85%] gap-3 md:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        {/* Avatar */}
                        <Sticker icon={msg.role === 'user' ? User : Bot} tone={msg.role === 'user' ? 'bg-butter' : 'bg-mint'} size="md" />

                        {/* Bubble */}
                        <div className={`rounded-2xl border-2 border-ink p-4 text-sm leading-relaxed md:text-base ${
                            msg.role === 'user'
                                ? 'rounded-tr-md bg-ink text-cream'
                                : 'rounded-tl-md bg-white text-ink'
                        }`}>
                            {msg.content}
                        </div>
                    </div>
                </motion.div>
            ))}
         </AnimatePresence>

         {loading && (
             <div className="flex justify-start gap-3" role="status">
                  <Sticker icon={Sparkles} tone="bg-mint" size="md" />
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border-2 border-ink bg-white px-4 py-3">
                      <span className="sr-only">The chef is typing</span>
                      <div className="h-2 w-2 rounded-full bg-ink motion-safe:animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="h-2 w-2 rounded-full bg-ink motion-safe:animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="h-2 w-2 rounded-full bg-ink motion-safe:animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
             </div>
         )}

         {error && (
             <div role="alert" className="mx-auto max-w-md rounded-2xl border-2 border-ink bg-blush py-2 text-center text-xs font-medium">
                 {error}
             </div>
         )}
         <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-4">
        <form onSubmit={sendMessage} className="flex items-center gap-2 rounded-full border-2 border-ink bg-white p-1.5 shadow-hard focus-within:outline focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-saffron">
            <button
                type="button"
                onClick={toggleListening}
                aria-label="Voice input"
                aria-pressed={isListening}
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink transition-colors ${
                    isListening ? 'bg-tomato text-white motion-safe:animate-pulse' : 'bg-blush hover:bg-butter'
                }`}
                title="Voice Input"
            >
                {isListening ? <Volume2 strokeWidth={1.75} className="h-5 w-5" /> : <Mic strokeWidth={1.75} className="h-5 w-5" />}
            </button>

            <label htmlFor="chatbot-input" className="sr-only">Message the chef</label>
            <input
                id="chatbot-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for recipes, tips, or ingredient substitutes..."
                className="min-h-[44px] flex-1 bg-transparent px-2 text-ink placeholder:text-muted/70 focus:outline-none focus-visible:outline-none"
                disabled={loading}
            />

            {isSpeaking && (
                <button
                    type="button"
                    onClick={stopSpeaking}
                    aria-label="Stop speaking"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-cream"
                    title="Stop Speaking"
                >
                    <VolumeX strokeWidth={1.75} className="h-5 w-5" />
                </button>
            )}

            <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-saffron transition-colors hover:bg-butter disabled:cursor-not-allowed disabled:opacity-50"
            >
                <Send strokeWidth={1.75} className="h-5 w-5" />
            </button>
        </form>
      </div>
    </div>
  )
}
