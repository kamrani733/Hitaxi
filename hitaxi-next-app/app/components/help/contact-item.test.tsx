/* eslint-disable no-undef */
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ContactItem } from './contact-item';
import { useRouter } from 'next/router';

// Mocking the next/router for testing navigation
jest.mock('next/router', () => ({
  useRouter: jest.fn(),
}));

// Mocking the icon element
const MockIcon = <svg data-testid="icon" />;

describe('ContactItem', () => {
  it('renders correctly with given props', () => {
    render(<ContactItem title="Contact Us" icon={MockIcon} link="/contact" />);

    // Check if the title is rendered
    expect(screen.getByText(/Contact Us/i)).toBeInTheDocument();

    // Check if the icon is rendered
    expect(screen.getByTestId('icon')).toBeInTheDocument();

    // Check if the link is rendered
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/contact');
  });
});
