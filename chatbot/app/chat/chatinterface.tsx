"use client"
import { useState, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Brain, Plus, MessageSquare, Menu, Trash2 } from "lucide-react"
import { UserButton, useUser } from "@clerk/nextjs"


type Message = { id: string; role: string; content: string; emotion?: string; timestamp?: string };
type Session = { id: string; title: string };

export default function ChatInterface() {
  const { user } = useUser();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<string | null>(null);
  const [currentIntensity, setCurrentIntensity] = useState<number | null>(null);
  const [chatSessions, setChatSessions] = useState<Session[]>([]);
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Scroll-to-bottom sentinel
  const bottomRef = useRef<HTMLDivElement>(null);

  // Guard: when true, the session-switch effect skips its fetch because
  // handleSend will set messages itself once the API call completes.
  const isSendingRef = useRef(false);

  // ── Effect 1: Load sessions on mount only ──────────────────────────
  // Runs once. Fetches all sessions, picks the most recent one.
  // Setting activeSession here intentionally triggers Effect 2.
  useEffect(() => {
    const loadSessions = async () => {
      try {
        const res = await fetch("/api/chat/history?sessionId=none");
        if (!res.ok) throw new Error("Failed to load sessions");
        const data = await res.json();
        const sessions: Session[] = data.sessions || [];
        setChatSessions(sessions);
        if (sessions.length > 0) {
          setActiveSession(sessions[0].id); // triggers Effect 2 to load messages
        }
      } catch (err) {
        console.error("[Chat] Failed to load sessions:", err);
      } finally {
        setIsHydrated(true);
      }
    };
    loadSessions();
  }, []); // mount only

  // Auto-scroll whenever messages update or the loading indicator appears
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // ── Effect 2: Load messages when the active session changes ────────
  // Skipped if called while handleSend is in flight (isSendingRef).
  useEffect(() => {
    if (!activeSession || isSendingRef.current) return;
    const loadMessages = async () => {
      try {
        const res = await fetch(`/api/chat/history?sessionId=${activeSession}`);
        if (!res.ok) throw new Error("Failed to load messages");
        const data = await res.json();
        setMessages(data.messages || []);
        setChatSessions(data.sessions || []);
      } catch (err) {
        console.error("[Chat] Failed to load messages:", err);
      }
    };
    loadMessages();
  }, [activeSession]);

  // Delete a chat session
  const handleDeleteSession = async (sessionId: string) => {
    if (!window.confirm("Are you sure you want to delete this chat? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/chat/history/delete?sessionId=${sessionId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setChatSessions((prev) => {
        const updated = prev.filter((s) => s.id !== sessionId);
        if (activeSession === sessionId) {
          setActiveSession(updated.length > 0 ? updated[0].id : null);
          setMessages([]);
        }
        return updated;
      });
    } catch (err) {
      alert("Failed to delete chat session.");
      console.error("[Chat] Delete error:", err);
    }
  };

  const startNewChat = () => {
    setActiveSession(null);
    setMessages([]);
    setCurrentEmotion(null);
    setCurrentIntensity(null);
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setLoading(true);
    isSendingRef.current = true; // block Effect 2 from competing

    // Show user message immediately
    setMessages((prev) => [...prev, { id: `opt-${Date.now()}`, role: "user", content: userMessage }]);

    // If no session yet, generate one — API will create it via upsert
    let sessionId = activeSession;
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      setActiveSession(sessionId); // Effect 2 skips because isSendingRef = true
    }

    try {
      const res = await fetch("/api/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: userMessage, sessionId }),
      });

      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const data = await res.json();

      if (data.memorySnapshot) {
        setCurrentEmotion(data.memorySnapshot.currentEmotion);
        setCurrentIntensity(data.memorySnapshot.currentIntensity);
      }

      // Replace optimistic state with authoritative DB snapshot
      const historyRes = await fetch(`/api/chat/history?sessionId=${sessionId}`);
      if (historyRes.ok) {
        const historyData = await historyRes.json();
        setMessages(historyData.messages || []);
        setChatSessions(historyData.sessions || []);
      }
    } catch (err) {
      console.error("[Chat] handleSend error:", err);
      setMessages((prev) => [
        ...prev.filter((m) => !m.id.startsWith("opt-")),
        { id: `err-${Date.now()}`, role: "assistant", content: "⚠️ Something went wrong connecting to the local backend." },
      ]);
    } finally {
      isSendingRef.current = false; // lift the guard
      setLoading(false);
    }
  };

  if (!isHydrated) {
    return <div className="flex h-screen w-full items-center justify-center text-zinc-400">Loading chat history...</div>;
  }

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <div
        className={`transform transition-all duration-300 ease-in-out bg-zinc-900 border-r border-zinc-800 flex flex-col shrink-0 z-20 absolute lg:relative h-full
        ${isSidebarOpen ? "w-65 translate-x-0" : "w-0 -translate-x-full lg:w-0 lg:translate-x-0 opacity-0 overflow-hidden"}`}
      >
        <div className="p-3">
          <Button
            onClick={startNewChat}
            className="w-full flex justify-start gap-2 h-11 bg-transparent hover:bg-zinc-800 text-zinc-200 border border-zinc-700 shadow-sm"
          >
            <Plus size={16} />
            New Chat
          </Button>
        </div>
        <ScrollArea className="flex-1 px-3">
          <div className="space-y-1 mt-2">
            <h3 className="text-xs font-semibold text-zinc-500 mb-2 px-2">RECENT</h3>
            {chatSessions.map((session) => (
              <div key={session.id} className="flex items-center group">
                <button
                  onClick={() => setActiveSession(session.id)}
                  className={`flex-1 text-left px-3 py-2.5 rounded-lg text-sm flex items-center gap-3 transition-colors ${
                    activeSession === session.id
                      ? "bg-zinc-800 text-zinc-100"
                      : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                  }`}
                >
                  <MessageSquare size={14} className={activeSession === session.id ? "text-indigo-400" : ""} />
                  <span className="truncate">{session.title}</span>
                </button>
                <button
                  onClick={() => handleDeleteSession(session.id)}
                  className="ml-1 p-1 rounded hover:bg-zinc-800 text-zinc-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete chat"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-zinc-800 flex items-center gap-2">
          <UserButton />
          <span className="text-sm text-zinc-300 truncate max-w-30">{user?.firstName || "User"}</span>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 h-full relative overflow-hidden">
        {/* Header */}
        <div className="h-14 border-b border-zinc-800 px-4 flex justify-between items-center bg-zinc-950/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-zinc-400 hover:text-zinc-100 p-2 -ml-2 rounded-md hover:bg-zinc-800 transition-colors"
            >
              <Menu size={20} />
            </button>
            <span className="font-medium text-zinc-200">Soul AI</span>
          </div>
          {currentEmotion && (
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium bg-zinc-900 text-zinc-300 px-2.5 py-1.5 rounded-md border border-zinc-700/50">
              <Brain size={12} className="text-indigo-400" />
              <span className="uppercase tracking-wider opacity-80">EMOTION:</span>
              <span className="capitalize text-indigo-300">{currentEmotion}</span>
              <span className="text-zinc-500">[{currentIntensity}/10]</span>
            </span>
          )}
        </div>

        {/* Messages — plain overflow div so scrollIntoView works natively */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto py-8 space-y-6">
            {messages.length === 0 && !loading && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-12 h-12 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mb-4">
                  <Brain size={22} className="text-indigo-400" />
                </div>
                <p className="text-zinc-400 text-sm">Start a conversation with Soul AI</p>
              </div>
            )}
            {messages.map((msg) => (
              <div key={msg.id} className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className="flex gap-3 max-w-[85%] md:max-w-[75%]">
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Brain size={14} className="text-indigo-400" />
                    </div>
                  )}
                  <div
                    className={`px-4 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? "bg-zinc-100 text-zinc-900 rounded-tr-sm"
                        : "bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex w-full justify-start">
                <div className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />
                  </div>
                  <div className="px-4 py-3 text-zinc-500 text-sm italic">Generating response...</div>
                </div>
              </div>
            )}
            {/* Sentinel — scrolled into view on every new message */}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-zinc-950">
          <div className="max-w-3xl mx-auto relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={loading ? "Waiting for AI..." : "Message the AI..."}
              className="w-full bg-zinc-900 border-zinc-700/50 text-zinc-100 pr-12 py-6 rounded-xl shadow-lg focus-visible:ring-1 focus-visible:ring-indigo-500 transition-all placeholder:text-zinc-500"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              disabled={loading}
            />
            <Button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              size="icon"
              className={`absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg transition-all ${
                input.trim() && !loading ? "bg-indigo-600 hover:bg-indigo-500 text-white" : "bg-zinc-800 text-zinc-500"
              }`}
            >
              <Send size={14} className={input.trim() && !loading ? "ml-0.5" : ""} />
            </Button>
          </div>
          <div className="text-center mt-3 text-[11px] text-zinc-500 font-medium tracking-wide">
            POWERED BY HYBRID LOCAL MLX ARCHITECTURE
          </div>
        </div>
      </div>
    </div>
  );
}