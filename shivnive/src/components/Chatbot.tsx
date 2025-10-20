import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! 👋 I\'m AgroBot. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simple intent-based bot logic
    setTimeout(() => {
      const botResponse = getBotResponse(input.toLowerCase());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const getBotResponse = (input: string): string => {
    // TODO: Integrate with real chatbot API or LLM
    // Example: OpenAI GPT, Dialogflow, or custom trained model
    
    // Simple keyword matching for demo
    if (input.includes('hello') || input.includes('hi')) {
      return 'Hello! Welcome to Agro Vision 360. How can I assist you today? 🌾';
    }
    if (input.includes('sell') || input.includes('farmer')) {
      return 'To sell your products, please login as a Farmer and navigate to the "Sell" page. You can list your products there! 🚜';
    }
    if (input.includes('price') || input.includes('ai pricing')) {
      return 'Our AI Pricing tool helps predict optimal prices for your crops based on market trends. Check it out in the AI Pricing section! 📊';
    }
    if (input.includes('contact') || input.includes('support')) {
      return 'You can reach our support team through the Contact Us page. We\'re here to help! 📞';
    }
    if (input.includes('order') || input.includes('track')) {
      return 'You can view and track your orders in the "My Orders" section after logging in as a buyer. 📦';
    }
    if (input.includes('help')) {
      return 'I can help you with:\n• Finding products 🛒\n• Selling as a farmer 🌾\n• AI price predictions 📊\n• Order tracking 📦\n• Support & contact 📞\n\nWhat would you like to know?';
    }
    
    return 'I\'m here to help! You can ask me about buying products, selling as a farmer, AI pricing, orders, or general support. What would you like to know? 🤔';
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        size="icon"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg glow-button bg-primary text-primary-foreground hover:bg-primary/90 z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] glass-card shadow-2xl z-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-primary/20">
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 bg-primary rounded-full animate-glow-pulse" />
          <h3 className="font-semibold">AgroBot</h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(false)}
          className="h-8 w-8"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.text}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-2xl px-4 py-2">
                <div className="flex space-x-1">
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-100" />
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-primary/20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex space-x-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-input/50 border-primary/20"
          />
          <Button type="submit" size="icon" className="glow-button">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
};
