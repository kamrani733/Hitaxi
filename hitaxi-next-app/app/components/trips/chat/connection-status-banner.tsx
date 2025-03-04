import { FC } from 'react';

// Connection status component
export const ConnectionStatusBanner: FC<{ connectionStatus: string }> = ({ connectionStatus }) => (
  <div className="p-2 bg-dark3 text-center text-sm text-white">
    {connectionStatus === 'searching' && (
      <span className="flex flex-col items-center justify-center gap-2">
        <span className="animate-pulse ">🔍 Searching for conversation...</span>
        <span className="text-dark6">Start Conversation And Then Send Message!</span>
      </span>
    )}
    {connectionStatus === 'connecting' && (
      <span className="flex items-center justify-center gap-2">
        <span className="animate-pulse">⚡ Connecting to chat...</span>
      </span>
    )}
    {connectionStatus === 'connected' && (
      <span className="flex items-center justify-center gap-2 text-green-400">
        <span>✅ Connected</span>
      </span>
    )}
    {connectionStatus === 'error' && (
      <span className="flex items-center justify-center gap-2 text-red-400">
        <span>❌ Connection error - Retrying...</span>
      </span>
    )}
  </div>
);
