import { HubConnectionBuilder, HubConnection } from '@microsoft/signalr';

class SignalRService {
  private connection: HubConnection | null = null;

  // Initialize the connection to SignalR
  public async connectToHub(
    hubUrl: string,
    token: string,
    conversationId: string,
    onMessageReceived: (senderId: string, text: string) => void
  ): Promise<HubConnection | null> {
    this.connection = new HubConnectionBuilder()
      .withUrl(hubUrl, {
        accessTokenFactory: () => token,
      })
      .withAutomaticReconnect()
      .build();

    if (this.connection) {
      this.connection.on('ReceiveMessage', (senderId, text) => {
        onMessageReceived(senderId, text);
      });

      try {
        await this.connection.start();
        await this.connection.invoke('JoinConversation', conversationId);
        console.log('SignalR Connected');
      } catch (error) {
        console.error('SignalR connection failed:', error);
        return null;
      }

      return this.connection;
    }

    return null;
  }

  // Send a message via SignalR
  public async sendMessage(
    receiverId: string,
    senderId: string,
    conversationId: string,
    message: string
  ): Promise<void> {
    if (this.connection) {
      try {
        await this.connection.invoke(
          'SendMessage',
          senderId,
          receiverId,
          message,
          conversationId
        );
        console.log('Message sent');
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  }

  // Stop the SignalR connection
  public stopConnection(): void {
    if (this.connection) {
      this.connection.stop();
      console.log('SignalR Disconnected');
    }
  }
}

const signalRService = new SignalRService();
export default signalRService;
