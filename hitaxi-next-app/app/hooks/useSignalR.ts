// hooks/useSignalR.ts
import { useState, useRef } from 'react';
import { useEffect } from 'react';
import { HubConnection } from '@microsoft/signalr';

interface UseSignalRProps {
  connectionRef: React.MutableRefObject<HubConnection | null>;
  userId: string | null;
  receiverId: string;
  conversationId: string;
  onMessageReceived: (senderId: string, text: string) => void;
  setIsConnected: (isConnected: boolean) => void;
}

export const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const useSignalR = ({
  connectionRef,
  userId,
  receiverId,
  conversationId,
  onMessageReceived,
  setIsConnected,
}: UseSignalRProps) => {
  useEffect(() => {
    if (connectionRef.current) {
      const hubConnection = connectionRef.current;

      if (hubConnection.state === 'Disconnected') {
        // In the SignalR connection setup
        hubConnection.on('ConversationClosedError', (message: string) => {
          console.error('Server reported closed conversation:', message);
        });
        hubConnection.on('ReceiveMessage', (senderId, text) => {
          if (senderId !== userId) {
            onMessageReceived(senderId, text); // Pass the received message to the parent component
          }
        });

        hubConnection.onclose((error) => {
          console.error('Connection closed:', error);
          setIsConnected(false);
        });

        const startConnection = async () => {
          try {
            await hubConnection.start();
            console.log('Connection established');
            await hubConnection.invoke('JoinConversation', conversationId);
            setIsConnected(true);
          } catch (error) {
            console.error('Failed to establish connection:', error);
            // Implement reconnection logic with a delay
            setTimeout(startConnection, 5000);
          }
        };

        startConnection();

        return () => {
          if (connectionRef.current) {
            console.log('Cleaning up connection');
            connectionRef.current.off('ReceiveMessage');
            connectionRef.current.stop();
            connectionRef.current = null;
          }
        };
      }
    }
  }, [connectionRef, userId, receiverId, conversationId, onMessageReceived, setIsConnected]);

  const sendMessage = async (senderId: string, receiverId: string, text: string) => {
    if (connectionRef.current && connectionRef.current.state === 'Connected') {
      try {
        console.log('Sending hook:', senderId, receiverId, text, conversationId);
        await connectionRef.current.invoke('SendMessage', senderId, receiverId, text, conversationId);
        console.log('Message sent:', text);
      } catch (error) {
        console.error('Error sending message:', error);
      }
    } else {
      console.error('Connection not established or invalid input');
    }
  };

  return { sendMessage };
};
