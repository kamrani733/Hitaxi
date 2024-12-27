import * as signalR from '@microsoft/signalr';

class SignalRService {
  private connection: signalR.HubConnection | null = null;

  public async connect(hubUrl: string): Promise<void> {
    try {
      this.connection = new signalR.HubConnectionBuilder()
        .withUrl(hubUrl, {
          transport: signalR.HttpTransportType.WebSockets,
        })
        .withAutomaticReconnect()
        .build();

      // Start the connection
      await this.connection.start();
      console.log('Connected to SignalR Hub');

      // Handle connection close
      this.connection.onclose((error) => {
        console.error('SignalR connection closed:', error);
      });
    } catch (error) {
      console.error('Error connecting to SignalR:', error);
      throw error;
    }
  }

  public on(eventName: string, callback: (...args: any[]) => void): void {
    if (!this.connection) {
      console.error('Connection is not established');
      return;
    }
    this.connection.on(eventName, callback);
  }

  public send(eventName: string, ...args: any[]): Promise<void> {
    if (!this.connection) {
      return Promise.reject(new Error('Connection is not established'));
    }
    return this.connection.send(eventName, ...args);
  }
}

export const signalRService = new SignalRService();
