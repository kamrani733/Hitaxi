/* eslint-disable no-undef */
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FAQItem from './FAQ-item';

jest.mock('@/public/svg/help/more-arrow.svg', () => () => 'MoreIcon');

describe('FAQItem Component', () => {
  const mockQuestion = 'What is React?';
  const mockAnswer =
    'React is a JavaScript library for building user interfaces.';
  const mockType = 'General';

  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, 'scrollHeight', {
      configurable: true,
      value: 100,
    });

    Object.defineProperty(HTMLElement.prototype, 'clientHeight', {
      configurable: true,
      value: 50,
    });
  });

  it('renders the question and answer correctly', () => {
    render(
      <FAQItem Question={mockQuestion} Answer={mockAnswer} Type={mockType} />
    );

    expect(screen.getByText(mockQuestion)).toBeInTheDocument();
    expect(screen.getByText(mockAnswer)).toBeInTheDocument();
  });

  it('toggles the answer visibility when clicked', () => {
    render(
      <FAQItem Question={mockQuestion} Answer={mockAnswer} Type={mockType} />
    );

    const headerElement = screen.getByText(mockQuestion).parentElement!;
    const answerElement = screen.getByText(mockAnswer).parentElement!; // Access the container element

    // Check the initial style
    expect(answerElement.style.maxHeight).toBe('0px');

    // Simulate click
    fireEvent.click(headerElement);

    // Check the updated style
    expect(answerElement.style.maxHeight).not.toBe('0px');
  });
});
