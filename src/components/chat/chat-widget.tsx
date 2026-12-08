"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpIcon, MessageCircleIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { USER } from "@/features/portfolio/data/user"

import { sendChatMessage, type ChatMessage } from "./chat-api"

const SUGGESTIONS = [
  "What do you work on?",
  "Tell me about Privora",
  "How can I reach you?",
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `Hey! I'm ${USER.firstName}'s assistant. Ask me anything about his work.`,
    },
  ])
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, busy, open])

  async function submit(text: string) {
    const value = text.trim()
    if (!value || busy) return

    const next: ChatMessage[] = [...messages, { role: "user", content: value }]
    setMessages(next)
    setInput("")
    setBusy(true)

    try {
      const reply = await sendChatMessage(next)
      setMessages([...next, { role: "assistant", content: reply }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Chat"
          className="fixed right-4 bottom-36 z-60 flex h-112 w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden border border-line bg-background shadow-xl sm:bottom-20"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="text-sm font-medium">Ask about {USER.firstName}</p>
              <p className="font-mono text-xs text-muted-foreground">
                AI assistant · demo UI
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-muted-foreground hover:text-foreground"
            >
              <XIcon className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn("flex", m.role === "user" && "justify-end")}
              >
                <p
                  className={cn(
                    "max-w-[85%] px-3 py-2",
                    m.role === "user"
                      ? "bg-foreground text-background"
                      : "bg-muted"
                  )}
                >
                  {m.content}
                </p>
              </div>
            ))}

            {busy && (
              <p className="w-fit bg-muted px-3 py-2 text-muted-foreground">
                Typing…
              </p>
            )}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => submit(s)}
                    className="border border-line px-3 py-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="flex items-center gap-2 border-t border-line p-3"
            onSubmit={(e) => {
              e.preventDefault()
              submit(input)
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="h-9 flex-1 border border-line bg-transparent px-3 text-sm outline-none focus-visible:border-foreground"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              aria-label="Send"
              className="grid size-9 place-items-center bg-foreground text-background disabled:opacity-40"
            >
              <ArrowUpIcon className="size-4" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle chat"
        className="fixed right-4 bottom-20 z-60 grid size-12 place-items-center bg-foreground text-background shadow-lg transition-transform hover:scale-105 sm:bottom-4"
      >
        {open ? (
          <XIcon className="size-5" />
        ) : (
          <MessageCircleIcon className="size-5" />
        )}
      </button>
    </>
  )
}
