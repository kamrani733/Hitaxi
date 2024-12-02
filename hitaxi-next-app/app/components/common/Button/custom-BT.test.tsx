/* eslint-disable no-undef */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CustomBT from './custom-BT';

// Mock react-i18next
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key, // Mock the translation function to return the key itself
    i18n: {
      changeLanguage: jest.fn(),
    },
  }),
}));

describe('CustomBT Component', () => {
  it('renders the button with the provided title', () => {
    render(<CustomBT title="test.title" />);
    expect(screen.getByText('test.title')).toBeInTheDocument();
  });

  it('calls the onClick handler when clicked', () => {
    const mockOnClick = jest.fn();
    render(<CustomBT title="Click Me" onclick={mockOnClick} />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('renders a link if the link prop is provided', () => {
    render(<CustomBT title="Link Button" link="/test-link" />);
    const linkElement = screen.getByRole('link', { hidden: true });
    expect(linkElement).toHaveAttribute('href', '/test-link');
  });
});
