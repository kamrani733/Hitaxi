'use client';

import { ChatMessage } from '@/core/types/chat';
import { format } from 'date-fns';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface MessageProps {
  message: ChatMessage;
  isCurrentUser: boolean;
  senderName: string;
  senderImage?: string;
}

// Safe date formatter that won't crash on invalid dates
const safeFormatDate = (dateString: string | undefined): string => {
  if (!dateString) return '';

  try {
    const date = new Date(dateString);
    // Check if date is valid
    if (isNaN(date.getTime())) return '';
    return format(date, 'MMM dd, yyyy HH:mm');
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

export function Message({ message, isCurrentUser, senderName, senderImage }: MessageProps) {
  // Ensure we have valid data
  const content = message?.content || '';
  const createdAt = message?.createdAt || new Date().toISOString();
  const safeSenderName = senderName || 'Unknown';
  const formattedDate = safeFormatDate(createdAt);

  return (
    <div
      className={cn(
        'flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-4 py-3 text-sm shadow-sm',
        isCurrentUser ? 'ml-auto bg-primary text-primary-foreground' : 'bg-background border border-border/50'
      )}
    >
      <div className="flex items-center gap-2">
        {!isCurrentUser && (
          <div className="relative h-6 w-6 rounded-full overflow-hidden border border-border/30">
            {senderImage ? (
              <Image src={senderImage} alt={safeSenderName} fill className="object-cover" />
            ) : (
              <div className="h-full w-full bg-secondary flex items-center justify-center text-xs font-medium">
                {safeSenderName.charAt(0)}
              </div>
            )}
          </div>
        )}
        <span className="text-xs font-medium">{safeSenderName}</span>
      </div>
      <p className="leading-relaxed whitespace-pre-wrap break-words">{content}</p>
      <div className={cn('flex flex-col gap-1', isCurrentUser ? 'items-end' : 'items-start')}>
        {/* Sender name */}
        <div className="text-xs font-medium text-slate-500">{safeSenderName}</div>

        {/* Message bubble */}
        <div
          className={cn(
            'rounded-lg px-4 py-3 text-sm shadow-sm',
            isCurrentUser
              ? 'bg-primary text-primary-foreground rounded-tr-none'
              : 'bg-slate-100 text-slate-800 rounded-tl-none'
          )}
        >
          <p className="whitespace-pre-wrap">{content}</p>
        </div>

        {/* Timestamp */}
        {formattedDate && <div className="text-xs text-slate-400 px-1 mt-1">{formattedDate}</div>}
      </div>
    </div>
  );
}
