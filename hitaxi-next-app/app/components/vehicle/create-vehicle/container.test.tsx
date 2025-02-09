import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import VehicleForm from './container';
import '@testing-library/jest-dom/extend-expect';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    pathname: '/',
  }),
}));

describe('VehicleForm', () => {
  test('renders input fields and button', () => {
    render(<VehicleForm />);

    expect(screen.getByPlaceholderText('Plate Number')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Model')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save vehicle/i })).toBeInTheDocument();
  });

  test('updates input values', () => {
    render(<VehicleForm />);

    const plateNumInput = screen.getByPlaceholderText('Plate Number') as HTMLInputElement;
    const modelInput = screen.getByPlaceholderText('Model') as HTMLInputElement;
    const vehicleTypeSelect = screen.getByRole('combobox') as HTMLSelectElement;

    fireEvent.change(plateNumInput, { target: { value: '123ABC' } });
    fireEvent.change(modelInput, { target: { value: 'Toyota' } });
    fireEvent.change(vehicleTypeSelect, { target: { value: '2' } });

    expect(plateNumInput.value).toBe('123ABC');
    expect(modelInput.value).toBe('Toyota');
    expect(vehicleTypeSelect.value).toBe('2');
  });

  test('disables button when saving', () => {
    render(<VehicleForm />);

    const button = screen.getByRole('button', { name: /save vehicle/i });
    expect(button).not.toBeDisabled();

    fireEvent.click(button);

    expect(button).toBeDisabled();
  });
});
