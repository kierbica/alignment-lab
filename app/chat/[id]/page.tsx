'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { assistants, getAssistant } from '@/app/data/assistants'
import { useTheme } from '@/components/theme-provider'
import { Moon, Sun, ArrowLeft, Send, Sparkles, Info } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  isStreaming?: boolean
}

export default function ChatPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()
  const assistant = getAssistant(params.id)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [showWalkthrough, setShowWalkthrough] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (!assistant) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted">Assistant not found.</p>
      </div>
    )
  }

  const sendMessage = async () => {
    if (!input.trim() || isStreaming) return
    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setIsStreaming(true)

    // Add empty assistant message for streaming
    setMessages((prev) => [...prev, { role: 'assistant', content: '', isStreaming: true }])

    try {
      const response = await fetch('/api/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assistantId: assistant.id,
          message: userMessage,
          history: messages,
        }),
      })

      if (!response.body) throw new Error('No response body')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (!data) continue
            try {
              const parsed = JSON.parse(data)
              if (parsed.content) {
                setMessages((prev) => {
                  const newMessages = [...prev]
                  const last = newMessages[newMessages.length - 1]
                  if (last && last.role === 'assistant') {
                    last.content += parsed.content
                  }
                  return newMessages
                })
              }
            } catch {
              continue
            }
          }
        }
      }
    } catch (error) {
      setMessages((prev) => {
        const newMessages = [...prev]
        const last = newMessages[newMessages.length - 1]
        if (last && last.role === 'assistant') {
          last.content = 'Error: Failed to get response. Please try again.'
          last.isStreaming = false
        }
        return newMessages
      })
    } finally {
      setIsStreaming(false)
      setMessages((prev) => {
        const newMessages = [...prev]
        const last = newMessages[newMessages.length - 1]
        if (last && last.role === 'assistant') {
          last.isStreaming = false
        }
        return newMessages
      })
    }
  }

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="glass flex items-center justify-between border-b border-border px-6 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/')}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-3 hover:text-foreground"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
            style={{ backgroundColor: `${assistant.auraColor}20` }}
          >
            {assistant.icon}
          </div>
          <div>
            <h1 className="font-semibold">{assistant.name}</h1>
            <p className="text-xs text-muted">{assistant.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowWalkthrough(true)}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-3 hover:text-foreground"
            aria-label="How to use"
          >
            <Info className="h-5 w-5" />
          </button>
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-3 hover:text-foreground"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{ backgroundColor: `${assistant.auraColor}20` }}
              >
                {assistant.icon}
              </div>
              <h2 className="text-xl font-semibold">{assistant.name}</h2>
              <p className="mt-2 max-w-md text-muted">{assistant.description}</p>
              <p className="mt-4 text-sm text-muted">
                Start a conversation or click the info button to see how to use this assistant.
              </p>
            </div>
          )}
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm"
                style={{
                  backgroundColor: msg.role === 'user' ? 'hsl(var(--brand))' : `${assistant.auraColor}20`,
                  color: msg.role === 'user' ? 'white' : assistant.auraColor,
                }}
              >
                {msg.role === 'user' ? 'You' : assistant.icon}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'rounded-br-sm bg-brand text-white'
                    : 'rounded-bl-sm border border-border bg-surface-1'
                }`}
                style={
                  msg.role === 'assistant'
                    ? { borderLeftColor: assistant.auraColor, borderLeftWidth: '3px' }
                    : undefined
                }
              >
                {msg.content}
                {msg.isStreaming && (
                  <span className="ml-1 inline-block h-4 w-1.5 animate-pulse bg-current align-middle" />
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border bg-surface-1 px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                sendMessage()
              }
            }}
            placeholder={`Message ${assistant.name}...`}
            rows={1}
            className="max-h-32 flex-1 resize-none rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isStreaming}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
            aria-label="Send"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Walkthrough Modal */}
      {showWalkthrough && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowWalkthrough(false)}>
          <div
            className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 bg-surface-1 p-6"
            style={{ borderColor: assistant.auraColor }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
                style={{ backgroundColor: `${assistant.auraColor}20` }}
              >
                {assistant.icon}
              </div>
              <h2 className="text-lg font-semibold" style={{ color: assistant.auraColor }}>
                How to use {assistant.name}
              </h2>
            </div>
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <pre className="whitespace-pre-wrap text-sm text-muted">{assistant.walkthrough}</pre>
            </div>
            <button
              onClick={() => setShowWalkthrough(false)}
              className="mt-6 w-full rounded-xl bg-brand py-2 font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
