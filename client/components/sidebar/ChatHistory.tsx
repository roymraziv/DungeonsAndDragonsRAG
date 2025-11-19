'use client';

import { useMemo } from 'react';
import type { Chat } from '@/lib/types';
import { ChatHistoryItem } from './ChatHistoryItem';

interface ChatHistoryProps {
  chats: Chat[];
  activeChatId?: string;
  onSelectChat: (chatId: string) => void;
  onDeleteChat: (chatId: string) => void;
  onRenameChat: (chatId: string, newTitle: string) => void;
}

export function ChatHistory({
  chats,
  activeChatId,
  onSelectChat,
  onDeleteChat,
  onRenameChat,
}: ChatHistoryProps) {
  // Group chats by date
  const groupedChats = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const groups: { [key: string]: Chat[] } = {
      Today: [],
      Yesterday: [],
      'Last 7 Days': [],
      Older: [],
    };

    chats.forEach((chat) => {
      const chatDate = new Date(chat.updated_at);
      const chatDay = new Date(
        chatDate.getFullYear(),
        chatDate.getMonth(),
        chatDate.getDate()
      );

      if (chatDay.getTime() === today.getTime()) {
        groups.Today.push(chat);
      } else if (chatDay.getTime() === yesterday.getTime()) {
        groups.Yesterday.push(chat);
      } else if (chatDay >= lastWeek) {
        groups['Last 7 Days'].push(chat);
      } else {
        groups.Older.push(chat);
      }
    });

    return groups;
  }, [chats]);

  if (chats.length === 0) {
    return (
      <div className="px-3 py-8 text-center text-sm text-muted-foreground">
        No chats yet. Start a new conversation!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {Object.entries(groupedChats).map(([groupName, groupChats]) => {
        if (groupChats.length === 0) return null;

        return (
          <div key={groupName}>
            <div className="text-xs text-muted-foreground px-3 py-2 font-semibold">
              {groupName}
            </div>
            <div className="space-y-1">
              {groupChats.map((chat) => (
                <ChatHistoryItem
                  key={chat.id}
                  chat={chat}
                  isActive={chat.id === activeChatId}
                  onSelect={() => onSelectChat(chat.id)}
                  onDelete={() => onDeleteChat(chat.id)}
                  onRename={(newTitle) => onRenameChat(chat.id, newTitle)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
