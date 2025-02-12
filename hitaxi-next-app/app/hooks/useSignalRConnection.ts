// hooks/useSignalRConnection.ts
import { useState, useEffect, useRef } from 'react';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

export default function useSignalRConnection(userId: string, conversationId: string, receiverId: string) {
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);

  useEffect(() => {
    if (!userId || !conversationId || !receiverId) return;

    const hubConnection = new HubConnectionBuilder()
      .withUrl('https://localhost:7217/api/chatHub', {
        accessTokenFactory: () => localStorage.getItem('token') || '',
      })
      .withAutomaticReconnect([0, 2000, 10000, 30000])
      .build();

    hubConnection.on('ReceiveMessage', (senderId, text) => {
      // Handle incoming message logic here, pass it to your global message state
    });

    hubConnection.onclose((error) => {
      console.error('Connection closed:', error);
      setIsConnected(false);
    });

    const startConnection = async () => {
      try {
        await hubConnection.start();
        console.log('WebSocket connection established');
        await hubConnection.invoke('JoinConversation', conversationId);
        setIsConnected(true);
      } catch (error) {
        console.error('Failed to establish connection:', error);
      }
    };

    startConnection();

    connectionRef.current = hubConnection;

    return () => {
      if (connectionRef.current) {
        connectionRef.current.off('ReceiveMessage');
        connectionRef.current = null;
      }
    };
  }, [userId, conversationId, receiverId]);

  const sendMessage = async (senderId: string, receiverId: string, message: string) => {
    if (!connectionRef.current || connectionRef.current.state !== 'Connected') {
      console.error('Not connected to the chat server.');
      return;
    }

    try {
      await connectionRef.current.invoke('SendMessage', senderId, receiverId, message);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return { isConnected, sendMessage };
}
