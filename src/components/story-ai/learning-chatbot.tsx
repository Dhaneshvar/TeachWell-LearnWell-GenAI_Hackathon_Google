'use client';

import { learningResourceChatbot } from '@/ai/flows/learning-resource-chatbot';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Bot, Send, User, Youtube } from 'lucide-react';
import React, { useRef, useState } from 'react';

type Message = {
  id: string;
  role: 'user' | 'bot';
  content: string;
  youtubeLinks?: string[];
  otherResources?: string[];
};

export function LearningChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await learningResourceChatbot({ question: input });
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: result.answer,
        youtubeLinks: result.youtubeLinks,
        otherResources: result.otherResources,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Chatbot Error',
        description: 'Failed to get a response. Please try again.',
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        scrollAreaRef.current?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
      }, 100);
    }
  };
  
  return (
    <Card className="h-[70vh] flex flex-col">
      <CardHeader className='flex-row items-center gap-3'>
        <Bot className="w-8 h-8 text-primary" />
        <div>
            <CardTitle>Learning Assistant</CardTitle>
            <p className="text-sm text-muted-foreground">Ask me anything about your readings!</p>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex items-start gap-3',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role === 'bot' && (
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-md rounded-lg p-3 text-sm',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.youtubeLinks && message.youtubeLinks.length > 0 && (
                    <div className="mt-2">
                        <h4 className="font-semibold text-xs mb-1">YouTube Resources:</h4>
                        {message.youtubeLinks.map((link, i) => (
                            <a href={link} key={i} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-blue-500 hover:underline">
                                <Youtube className="h-4 w-4"/>
                                {link}
                            </a>
                        ))}
                    </div>
                  )}
                  {message.otherResources && message.otherResources.length > 0 && (
                     <div className="mt-2">
                        <h4 className="font-semibold text-xs mb-1">Other Resources:</h4>
                        {message.otherResources.map((link, i) => (
                            <a href={link} key={i} target="_blank" rel="noopener noreferrer" className="block text-xs text-blue-500 hover:underline">
                                {link}
                            </a>
                        ))}
                    </div>
                  )}
                </div>
                {message.role === 'user' && (
                  <Avatar>
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      <User />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
             {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot />
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-md rounded-lg p-3 text-sm bg-muted">
                    <p>Thinking...</p>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question here..."
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading} className="bg-accent hover:bg-accent/90">
            <Send className="h-4 w-4 text-accent-foreground" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
