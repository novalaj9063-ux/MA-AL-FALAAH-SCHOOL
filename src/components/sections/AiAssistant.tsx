"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, X, Send, Bot, User, Loader2 } from "lucide-react";
import { askFaq } from "@/ai/flows/ai-powered-faq-assistant";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "bot";
  text: string;
};

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Halo! Saya Al-Falaah Bot. Ada yang bisa saya bantu terkait informasi sekolah, pendaftaran, atau kurikulum kami?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await askFaq({ question: userMessage });
      setMessages(prev => [...prev, { role: "bot", text: response.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "bot", text: "Maaf, terjadi kesalahan teknis. Silakan coba lagi nanti." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl z-50 transition-all duration-300",
          isOpen ? "bg-accent rotate-90" : "bg-primary hover:scale-110"
        )}
      >
        {isOpen ? <X className="h-6 w-6 text-accent-foreground" /> : <MessageSquare className="h-6 w-6 text-white" />}
      </Button>

      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[500px] z-50 flex flex-col shadow-2xl border-primary/10 overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          <CardHeader className="bg-primary text-white p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-base font-headline">Al-Falaah Assistant</CardTitle>
                <p className="text-[10px] text-blue-100 uppercase tracking-widest">AI-Powered Support</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-grow overflow-y-auto p-4 space-y-4 bg-background" ref={scrollRef}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={cn(
                  "flex items-start gap-2 max-w-[85%]",
                  msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                  msg.role === "user" ? "bg-accent text-accent-foreground" : "bg-primary text-white"
                )}>
                  {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={cn(
                  "p-3 rounded-2xl text-sm leading-relaxed",
                  msg.role === "user" 
                    ? "bg-accent text-accent-foreground rounded-tr-none" 
                    : "bg-white text-foreground shadow-sm rounded-tl-none border border-border"
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-2 max-w-[85%]">
                <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-border flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-xs text-muted-foreground italic">Bot sedang mengetik...</span>
                </div>
              </div>
            )}
          </CardContent>

          <div className="p-4 bg-white border-t border-border">
            <div className="flex gap-2">
              <Input
                placeholder="Tanyakan sesuatu..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="bg-background border-border focus-visible:ring-accent"
              />
              <Button size="icon" onClick={handleSend} className="bg-primary hover:bg-primary/90 shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
