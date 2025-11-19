'use client';

import { Plus, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Chat } from '@/lib/types';
import { ChatHistory } from './ChatHistory';
import { UserProfile } from '../auth/UserProfile';

interface SidebarProps {
  chats: Chat[];
  activeChatId?: string;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  onDeleteChat: (chatId: string) => void;
  onRenameChat: (chatId: string, newTitle: string) => void;
}

export function Sidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  onRenameChat,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-sidebar border border-sidebar-border text-sidebar-foreground"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-40
          w-64 bg-sidebar border-r border-sidebar-border flex-shrink-0
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="h-full flex flex-col">
          {/* New Chat Button */}
          <div className="p-4">
            <button
              onClick={() => {
                onNewChat();
                setIsOpen(false);
              }}
              className="w-full px-4 py-3 bg-sidebar-accent hover:bg-sidebar-accent/80 text-sidebar-foreground border border-sidebar-border transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto px-2">
            <ChatHistory
              chats={chats}
              activeChatId={activeChatId}
              onSelectChat={(chatId) => {
                onSelectChat(chatId);
                setIsOpen(false);
              }}
              onDeleteChat={onDeleteChat}
              onRenameChat={onRenameChat}
            />
          </div>

          {/* User Profile */}
          <UserProfile />
        </div>
      </aside>
    </>
  );
}
