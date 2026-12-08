export type ChatMessage = { role: "user" | "assistant"; content: string }

/** Sends the conversation to /api/chat and returns the assistant's reply. */
export async function sendChatMessage(history: ChatMessage[]): Promise<string> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history }),
    })

    const data = (await res.json().catch(() => null)) as {
      reply?: string
      error?: string
    } | null

    if (!res.ok || !data?.reply) {
      return data?.error ?? "Something went wrong. Please try again."
    }
    return data.reply
  } catch {
    return "Couldn't reach the server. Check your connection and try again."
  }
}
