"use client"

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ChatMessageList, type ChatMessage } from "./chat-message-list"

const SUGGESTED_QUESTIONS = [
  "Quais materiais preciso para montar as calhas?",
  "Como montar o filtro de areia e carvão ativado?",
  "Como manter a cisterna limpa?",
]

const GENERIC_ERROR = "Não foi possível responder agora. Tente novamente."

export function ChatSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const lastMessageId = useRef(0)

  const createMessageId = () => {
    lastMessageId.current += 1
    return String(lastMessageId.current)
  }

  const sendMessage = async (content: string) => {
    const question = content.trim()
    if (!question || isLoading) return

    const history = [...messages, { id: createMessageId(), role: "user" as const, content: question }]
    const assistantId = createMessageId()

    setMessages([...history, { id: assistantId, role: "assistant", content: "" }])
    setDraft("")
    setError(null)
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-12).map(({ role, content }) => ({ role, content: content.slice(0, 1000) })),
        }),
      })

      if (!response.ok || !response.body) {
        throw new Error(`Falha na requisição: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let answer = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        answer += decoder.decode(value, { stream: true })
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId ? { ...message, content: answer } : message,
          ),
        )
      }
    } catch {
      setMessages((current) => current.filter((message) => message.id !== assistantId))
      setError(GENERIC_ERROR)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendMessage(draft)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const isComposing = event.nativeEvent.isComposing || event.keyCode === 229
    if (event.key === "Enter" && !event.shiftKey && !isComposing) {
      event.preventDefault()
      void sendMessage(draft)
    }
  }

  return (
    <section id="assistente" aria-labelledby="assistente-titulo" className="py-12 sm:py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 mb-3 sm:mb-4 text-xs sm:text-sm font-medium text-accent bg-accent/10 rounded-full border border-accent/20">
            Assistente virtual
          </span>
          <h2
            id="assistente-titulo"
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground text-balance"
          >
            Tire suas dúvidas
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto text-pretty">
            Pergunte como montar a captação e o tratamento de água da chuva, passo a passo.
          </p>
        </div>

        <div className="rounded-xl sm:rounded-2xl border border-border bg-background overflow-hidden">
          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-2 p-4 sm:p-6 border-b border-border">
              {SUGGESTED_QUESTIONS.map((question) => (
                <Button
                  key={question}
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isLoading}
                  onClick={() => void sendMessage(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
          ) : (
            <ChatMessageList messages={messages} />
          )}

          {error ? (
            <p role="alert" className="px-4 sm:px-6 pb-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <form onSubmit={handleSubmit} className="flex items-end gap-2 sm:gap-3 border-t border-border p-4 sm:p-6">
            <label htmlFor="chat-pergunta" className="sr-only">
              Sua pergunta
            </label>
            <Textarea
              id="chat-pergunta"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={1000}
              rows={2}
              placeholder="Ex.: Como montar o filtro de areia?"
              className="resize-none"
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !draft.trim()}
              aria-label="Enviar pergunta"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
