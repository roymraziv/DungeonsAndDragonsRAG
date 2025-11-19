'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { MessageList } from './MessageList';
import { InputArea } from './InputArea';

interface ChatInterfaceProps {
  chatId: string;
  initialMessages?: Message[];
}

export function ChatInterface({ chatId, initialMessages = [] }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (content: string) => {
    // Create user message
    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      chat_id: chatId,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // TODO: Backend integration - Real RAG pipeline
      // Current: Mock responses from SQLite
      // Future: POST /api/v1/rag/query with vector search

      const response = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: content,
          context: messages.slice(-5), // Last 5 messages for context
          chat_id: chatId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      // Create assistant message
      const assistantMessage: Message = {
        id: `msg-${Date.now()}-assistant`,
        chat_id: chatId,
        role: 'assistant',
        content: data.content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);

      // Show error message
      const errorMessage: Message = {
        id: `msg-${Date.now()}-error`,
        chat_id: chatId,
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <MessageList messages={messages} isLoading={isLoading} />
      <InputArea onSend={handleSendMessage} disabled={isLoading} />
    </>
  );
}
