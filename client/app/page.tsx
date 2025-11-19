'use client';

import { useState, useEffect } from 'react';
import type { Chat } from '@/lib/types';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { ChatInterface } from '@/components/chat/ChatInterface';

export default function Home() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | undefined>();
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize database and load chats
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Initialize database
        await fetch('/api/db/init');

        // Load chats from localStorage (fallback for now)
        const storedChats = localStorage.getItem('dnd-chats');
        if (storedChats) {
          const parsedChats = JSON.parse(storedChats);
          setChats(parsedChats.map((chat: any) => ({
            ...chat,
            created_at: new Date(chat.created_at),
            updated_at: new Date(chat.updated_at),
          })));
        }

        setIsInitialized(true);
      } catch (error) {
        console.error('Failed to initialize app:', error);
        setIsInitialized(true);
      }
    };

    initializeApp();
  }, []);

  // Save chats to localStorage whenever they change
  useEffect(() => {
    if (isInitialized && chats.length > 0) {
      localStorage.setItem('dnd-chats', JSON.stringify(chats));
    }
  }, [chats, isInitialized]);

  const handleNewChat = () => {
    const newChat: Chat = {
      id: `chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: 'New Chat',
      created_at: new Date(),
      updated_at: new Date(),
    };

    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  };

  const handleSelectChat = (chatId: string) => {
    setActiveChatId(chatId);
  };

  const handleDeleteChat = (chatId: string) => {
    setChats((prev) => prev.filter((chat) => chat.id !== chatId));
    if (activeChatId === chatId) {
      setActiveChatId(undefined);
    }
  };

  const handleRenameChat = (chatId: string, newTitle: string) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? { ...chat, title: newTitle, updated_at: new Date() }
          : chat
      )
    );
  };

  // Create initial chat if none exists
  useEffect(() => {
    if (isInitialized && chats.length === 0 && !activeChatId) {
      handleNewChat();
    }
  }, [isInitialized, chats.length, activeChatId]);

  if (!isInitialized) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Initializing D&D 2e RAG...
          </h2>
          <div className="text-muted-foreground">Loading database and seed data</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        onRenameChat={handleRenameChat}
      />

      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-14 border-b border-border flex items-center px-6">
          <h1 className="text-lg font-semibold text-foreground">
            {activeChatId
              ? chats.find((c) => c.id === activeChatId)?.title || 'Chat'
              : 'D&D 2nd Edition RAG'}
          </h1>
        </header>

        {/* Chat Interface */}
        {activeChatId ? (
          <ChatInterface chatId={activeChatId} />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Welcome to D&D 2e RAG
              </h2>
              <p className="text-muted-foreground mb-6">
                Start a new chat to begin querying D&D 2nd Edition content
              </p>
              <button
                onClick={handleNewChat}
                className="px-6 py-3 bg-primary hover:bg-primary/80 text-primary-foreground transition-colors"
              >
                Start New Chat
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
