import type { Message as MessageType } from '@/lib/types';

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-3xl px-4 py-3 ${
          isUser
            ? 'bg-user-message text-foreground'
            : 'bg-assistant-message text-foreground'
        }`}
      >
        {typeof message.content === 'string' ? (
          <div className="whitespace-pre-wrap">{message.content}</div>
        ) : (
          <div className="space-y-2">
            <div className="text-sm font-semibold text-accent">
              {message.content.type.toUpperCase()}
            </div>
            <div className="whitespace-pre-wrap">{message.content.formatted}</div>
            {message.content.sources && message.content.sources.length > 0 && (
              <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                <div className="font-semibold mb-1">Sources:</div>
                {message.content.sources.map((source, i) => (
                  <div key={i}>{source}</div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
