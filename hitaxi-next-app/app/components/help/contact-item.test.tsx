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
  /* 
  it('navigates to the correct link when clicked', () => {
    const push = jest.fn(); // Mocking the push method

    // Mocking useRouter to return the push method
    (useRouter as jest.Mock).mockReturnValue({
      push,
    });

    render(<ContactItem title="Contact Us" icon={MockIcon} link="/contact" />);

    const link = screen.getByRole('link');
    fireEvent.click(link); // Simulate a click on the link

    // Check if the push function was called with the correct URL
    expect(push).toHaveBeenCalledWith('/contact');
  }); */
});
