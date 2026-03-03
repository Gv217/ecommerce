import { useState } from "react";
import { Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Message {
  id: number;
  sender: "support" | "user";
  text: string;
  time: string;
}

const initialMessages: Message[] = [
  { id: 1, sender: "support", text: "Welcome! How can I help you today?", time: "10:00 am" },
];

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }).toLowerCase(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulated support reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "support",
          text: "Thank you for your message! A support agent will be with you shortly.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }).toLowerCase(),
        },
      ]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-foreground">Live Support Chat</h1>
        <p className="text-sm text-muted-foreground">Real-time assistance from our team</p>
      </div>

      {/* Messages */}
      <Card className="glass-card flex-1 overflow-hidden flex flex-col">
        <CardContent className="p-6 flex-1 overflow-y-auto space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex items-start gap-3 max-w-[70%] ${msg.sender === "user" ? "flex-row-reverse" : ""}`}>
                <Avatar className="w-8 h-8 shrink-0">
                  <AvatarFallback className={msg.sender === "support" ? "bg-green-500 text-white text-xs" : "bg-primary text-primary-foreground text-xs"}>
                    {msg.sender === "support" ? "E" : "Y"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className={`text-xs mb-1 ${msg.sender === "user" ? "text-right" : ""} text-muted-foreground`}>
                    {msg.sender === "support" ? "ElectraSupport" : "You"}
                  </p>
                  <div className={`rounded-2xl px-4 py-2.5 text-sm ${
                    msg.sender === "user"
                      ? "gradient-cyan text-primary-foreground"
                      : "bg-secondary/50 border border-border text-foreground"
                  }`}>
                    {msg.text}
                  </div>
                  <p className={`text-xs mt-1 text-muted-foreground ${msg.sender === "user" ? "text-right" : ""}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Input */}
      <div className="flex items-center gap-3 mt-4">
        <Input
          placeholder="Type a message..."
          className="bg-secondary/30 border-border/50 h-12"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <Button variant="gradient" size="icon" className="h-12 w-12 rounded-full shrink-0" onClick={sendMessage}>
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default ChatPage;
