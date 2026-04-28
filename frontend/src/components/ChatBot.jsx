import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, Volume2, VolumeX, Bot, User, ChefHat, Sparkles } from 'lucide-react'
import { getApiBase } from '../apiBase'

const API_BASE = getApiBase()

export default function ChatBot({ user }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `👋 Bonjour${user ? ' ' + user.name : ''}! I'm your AI Chef. Ask me anything about cooking, recipes, or ingredients!`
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
    <div className="h-[calc(100vh-140px)] flex flex-col relative max-w-5xl mx-auto">
      
      {/* Header Area */}
      <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-emerald-400 text-white shadow-lg shadow-green-200 mb-2">
            <ChefHat className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold font-heading text-gray-800">Sous Chef AI</h2>
          <p className="text-gray-500 text-sm">Expert culinary advice at your fingertips</p>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-2 space-y-6">
         <AnimatePresence initial={false}>
            {messages.map((msg, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                    <div className={`flex max-w-[80%] md:max-w-[70%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        {/* Avatar */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                            msg.role === 'user' 
                                ? 'bg-indigo-100 text-indigo-600' 
                                : 'bg-green-100 text-primary'
                        }`}>
                            {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                        </div>

                        {/* Bubble */}
                        <div className={`p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed ${
                            msg.role === 'user'
                                ? 'bg-indigo-600 text-white rounded-tr-none' 
                                : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                        }`}>
                            {msg.content}
                        </div>
                    </div>
                </motion.div>
            ))}
         </AnimatePresence>

         {loading && (
             <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="flex justify-start gap-3"
             >
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-primary shadow-sm">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-gray-100 flex items-center gap-1 shadow-sm">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
             </motion.div>
         )}
         
         {error && (
             <div className="text-center text-red-500 text-xs py-2 bg-red-50 rounded-lg mx-auto max-w-md">
                 {error}
             </div>
         )}
         
         <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-4 px-4 pb-4">
        <form onSubmit={sendMessage} className="relative bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/50 p-2 flex items-center gap-2">
            
            <button
                type="button"
                onClick={toggleListening}
                className={`p-3 rounded-xl transition-all ${
                    isListening 
                        ? 'bg-red-500 text-white animate-pulse shadow-red-200 shadow-lg' 
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
                title="Voice Input"
            >
                {isListening ? <Volume2 className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for recipes, tips, or ingredient substitutes..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-gray-700 placeholder-gray-400 px-2"
                disabled={loading}
            />

            {isSpeaking && (
                <button
                    type="button"
                    onClick={stopSpeaking}
                    className="p-2 text-primary hover:bg-green-50 rounded-lg"
                    title="Stop Speaking"
                >
                    <VolumeX className="w-5 h-5" />
                </button>
            )}

            <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-3 bg-gradient-to-r from-primary to-emerald-500 text-white rounded-xl shadow-lg shadow-green-200 hover:shadow-green-300 transform transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Send className="w-5 h-5" />
            </button>
        </form>
      </div>
    </div>
  )
}
