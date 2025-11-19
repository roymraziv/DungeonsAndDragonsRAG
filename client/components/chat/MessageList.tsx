'use client';

import { useEffect, useRef } from 'react';
import type { Message as MessageType } from '@/lib/types';
import { Message } from './Message';
import { TypingIndicator } from './TypingIndicator';

interface MessageListProps {
  messages: MessageType[];
  isLoading?: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Welcome to D&D 2e RAG
            </h2>
            <p className="text-muted-foreground">
              Ask about spells, monsters, classes, rules, and more from Advanced
              Dungeons & Dragons 2nd Edition.
            </p>
            <div className="mt-8 grid gap-3 max-w-md mx-auto text-left">
              <div className="p-3 bg-card border border-border hover:border-primary cursor-pointer transition-colors">
                <div className="text-sm text-foreground">
                  What is the Fireball spell?
                </div>
              </div>
              <div className="p-3 bg-card border border-border hover:border-primary cursor-pointer transition-colors">
                <div className="text-sm text-foreground">
                  Tell me about Goblins
                </div>
              </div>
              <div className="p-3 bg-card border border-border hover:border-primary cursor-pointer transition-colors">
                <div className="text-sm text-foreground">
                  How does initiative work?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
