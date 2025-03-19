// useSignalRConnection.ts
import { useState, useRef, useCallback } from 'react';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';

export const useSignalRConnection = (hubUrl: string, onReceiveMessage: (senderId: string, text: string) => void) => {
  const connectionRef = useRef<HubConnection | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'searching' | 'connecting' | 'connected' | 'error'>(
    'searching'
  );
  const [isConnected, setIsConnected] = useState(false);

  const initializeConnection = useCallback(
    async (convId: string) => {
      if (connectionRef.current && connectionRef.current.state === HubConnectionState.Connected) {
        return;
      }
      setConnectionStatus('connecting');
      const hubConnection = new HubConnectionBuilder()
        .withUrl(hubUrl)
        .withAutomaticReconnect([0, 2000, 10000, 30000])
        .build();

      hubConnection.on('ReceiveMessage', (senderId, text) => {
        onReceiveMessage(senderId, text);
      });

      hubConnection.onclose((error) => {
        console.error('Connection closed:', error);
        setIsConnected(false);
      });

      try {
        await hubConnection.start();
        await hubConnection.invoke('JoinConversation', convId);
        setConnectionStatus('connected');
        setIsConnected(true);
        connectionRef.current = hubConnection;
      } catch (error) {
        setConnectionStatus('error');
        console.error('Failed to establish connection:', error);
      }
    },
    [hubUrl, onReceiveMessage]
  );

  const closeConnection = useCallback(() => {
    if (connectionRef.current) {
      connectionRef.current.off('ReceiveMessage');
      connectionRef.current.stop().catch((err) => console.error('Error stopping connection:', err));
      connectionRef.current = null;
      setIsConnected(false);
    }
  }, []);

  return { initializeConnection, closeConnection, connectionStatus, isConnected, connectionRef };
};
