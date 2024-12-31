/* eslint-disable no-undef */
import { render } from '@testing-library/react';
import ThemeScript from './theme-script';

describe('ThemeScript', () => {
  beforeEach(() => {
    // Reset the mock before each test to ensure a clean slate
    localStorage.clear();
    document.body.className = ''; // Clear any classes added to the body
  });

  it('should add dark class to body if theme is dark in localStorage', () => {
    // Mock localStorage to simulate a theme of 'dark'
    localStorage.setItem('theme', 'dark');

    // Render the component
    render(<ThemeScript />);

    // Check if the body has the dark class
    expect(document.body.classList.contains('dark')).toBe(true);
  });

  it('should remove dark class from body if theme is not dark in localStorage', () => {
    // Mock localStorage to simulate a theme of 'light'
    localStorage.setItem('theme', 'light');

    // Render the component
    render(<ThemeScript />);

    // Check if the body does not have the dark class
    expect(document.body.classList.contains('dark')).toBe(false);
  });

  it('should set theme to dark and add dark class if no theme in localStorage', () => {
    // Clear localStorage to simulate no theme stored
    localStorage.clear();

    // Render the component
    render(<ThemeScript />);

    // Check if localStorage has been set to dark and body has the dark class
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.body.classList.contains('dark')).toBe(true);
  });
});
