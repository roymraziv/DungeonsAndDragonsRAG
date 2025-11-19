'use client';

import { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import type { Chat } from '@/lib/types';

interface ChatHistoryItemProps {
  chat: Chat;
  isActive?: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onRename: (newTitle: string) => void;
}

export function ChatHistoryItem({
  chat,
  isActive,
  onSelect,
  onDelete,
  onRename,
}: ChatHistoryItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(chat.title);
  const [isHovered, setIsHovered] = useState(false);

  const handleSaveEdit = () => {
    if (editedTitle.trim()) {
      onRename(editedTitle.trim());
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedTitle(chat.title);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="px-3 py-2 bg-sidebar-accent">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSaveEdit();
              if (e.key === 'Escape') handleCancelEdit();
            }}
            className="flex-1 px-2 py-1 bg-input text-foreground text-sm border border-input focus:border-ring focus:outline-none"
            autoFocus
          />
          <button
            onClick={handleSaveEdit}
            className="p-1 hover:bg-sidebar-accent"
          >
            <Check className="w-3 h-3 text-green-500" />
          </button>
          <button
            onClick={handleCancelEdit}
            className="p-1 hover:bg-sidebar-accent"
          >
            <X className="w-3 h-3 text-red-500" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
      className={`group px-3 py-2 cursor-pointer text-sm transition-colors ${
        isActive
          ? 'bg-sidebar-accent text-sidebar-foreground'
          : 'text-sidebar-foreground hover:bg-sidebar-accent'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate flex-1">{chat.title}</span>
        {(isHovered || isActive) && (
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
              className="p-1 hover:bg-sidebar-accent opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Edit2 className="w-3 h-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-1 hover:bg-sidebar-accent opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
