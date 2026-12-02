export type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
}

type ChatMessageListProps = {
  messages: ChatMessage[]
}

export function ChatMessageList({ messages }: ChatMessageListProps) {
  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Conversa com o assistente"
      className="h-[420px] overflow-y-auto space-y-4 p-4 sm:p-6"
    >
      {messages.map((message) => {
        const isUser = message.role === "user"

        return (
          <div key={message.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] sm:max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed ${
                isUser ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground"
              }`}
            >
              {message.content || "Digitando…"}
            </p>
          </div>
        )
      })}
    </div>
  )
}
