import React from 'react';
import { render, screen } from '@testing-library/react';
import ChatMessages from './chat-messages';
import '@testing-library/jest-dom';

describe('ChatMessages Component', () => {
  interface Message {
    type: 'incoming' | 'outgoing';
    content: string;
    time: string;
  }

  const mockMessages: Message[] = [
    { type: 'incoming', content: 'Hello!', time: '10:00 AM' },
    { type: 'outgoing', content: 'Hi there!', time: '10:01 AM' },
  ];

  const mockRef = React.createRef<HTMLDivElement>();

  test('renders all messages correctly', () => {
    render(<ChatMessages messages={mockMessages} messagesEndRef={mockRef} />);

    // Check for message content
    expect(screen.getByText('Hello!')).toBeInTheDocument();
    expect(screen.getByText('Hi there!')).toBeInTheDocument();

    // Check for timestamps
    expect(screen.getByText('10:00 AM')).toBeInTheDocument();
    expect(screen.getByText('10:01 AM')).toBeInTheDocument();
  });

  test('applies correct styles to incoming messages', () => {
    render(<ChatMessages messages={mockMessages} messagesEndRef={mockRef} />);

    const incomingMessage = screen.getByText('Hello!');
    expect(incomingMessage).toHaveClass('bg-dark3 text-white self-start');
    expect(incomingMessage).toHaveStyle('align-self: flex-start');
    expect(incomingMessage).toHaveStyle('border-radius: 20px 20px 20px 0');
  });

  test('applies correct styles to outgoing messages', () => {
    render(<ChatMessages messages={mockMessages} messagesEndRef={mockRef} />);

    const outgoingMessage = screen.getByText('Hi there!');
    expect(outgoingMessage).toHaveClass('bg-primary text-dark2 self-end');
    expect(outgoingMessage).toHaveStyle('align-self: flex-end');
    expect(outgoingMessage).toHaveStyle('border-radius: 20px 20px 0 20px');
  });

  test('renders correctly with no messages', () => {
    render(<ChatMessages messages={[]} messagesEndRef={mockRef} />);

    // Check that no message elements are rendered
    expect(screen.queryByText(/./)).not.toBeInTheDocument();
  });

  test('includes messagesEndRef in the DOM', () => {
    render(<ChatMessages messages={mockMessages} messagesEndRef={mockRef} />);

    // Ensure the ref element is in the DOM
    expect(mockRef.current).toBeInTheDocument();
  });
});
