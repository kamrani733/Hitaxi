/* eslint-disable no-undef */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import VehicleForm from './container'; 
import { useRouter, useSearchParams } from 'next/navigation';
import { useCreateVehicle } from '@/app/hooks/useCreateVehicle';
import { useEditVehicle } from '@/app/hooks/useEditVehicle';


jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));


jest.mock('@/app/hooks/useCreateVehicle', () => ({
  useCreateVehicle: jest.fn(() => ({
    mutate: jest.fn(),
    isPending: false,
  })),
}));

jest.mock('@/app/hooks/useEditVehicle', () => ({
  useEditVehicle: jest.fn(() => ({
    mutate: jest.fn(),
    isPending: false,
  })),
}));


jest.mock('@/app/core/utils/storage.service', () => ({
  getItem: jest.fn(() => 'driver-123'),
}));


jest.mock('@/app/components/common/Button/Custom-BT', () => ({
  CustomBT: ({ title, onclick, disabled }: { title: string; onclick?: () => void; disabled?: boolean }) => (
    <button data-testid="custom-button" onClick={onclick} disabled={disabled}>
      {title}
    </button>
  ),
}));

describe('VehicleForm Component', () => {
  const mockRouter = {
    push: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
  });

  it('renders the form with default values when no query parameters are provided', () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());

    render(<VehicleForm />);

    
    expect(screen.getByPlaceholderText('Plate Number')).toHaveValue('');
    expect(screen.getByPlaceholderText('Model')).toHaveValue('');

    
    expect(screen.getByText('Save Vehicle')).toBeInTheDocument();
  });

  it('renders the form with pre-filled values when query parameters are provided', () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      new URLSearchParams({
        plateNum: 'ABC123',
        model: 'Toyota Camry',
        vehicleType: '0',
      })
    );

    render(<VehicleForm />);

    
    expect(screen.getByPlaceholderText('Plate Number')).toHaveValue('ABC123');
    expect(screen.getByPlaceholderText('Model')).toHaveValue('Toyota Camry');

    
    expect(screen.getByRole('combobox')).toHaveValue(0); 

    
    expect(screen.getByText('Edit Vehicle')).toBeInTheDocument();
  });

  it('handles form submission for creating a new vehicle', async () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());
    const createVehicleMock = jest.fn();
    (useCreateVehicle as jest.Mock).mockReturnValue({ mutate: createVehicleMock, isPending: false });

    render(<VehicleForm />);

    
    fireEvent.change(screen.getByPlaceholderText('Plate Number'), { target: { value: 'XYZ789' } });
    fireEvent.change(screen.getByPlaceholderText('Model'), { target: { value: 'Honda Civic' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '1' } }); 

    
    fireEvent.click(screen.getByText('Save Vehicle'));

    await waitFor(() => {
      expect(createVehicleMock).toHaveBeenCalledWith({
        plateNum: 'XYZ789',
        model: 'Honda Civic',
        vehicleType: 1,
        driverId: 'driver-123',
      });
      expect(mockRouter.push).toHaveBeenCalledWith('/profile/vehicle');
    });
  });

  it('handles form submission for editing an existing vehicle', async () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      new URLSearchParams({
        plateNum: 'ABC123',
        model: 'Toyota Camry',
        vehicleType: '0',
      })
    );
    const editVehicleMock = jest.fn();
    (useEditVehicle as jest.Mock).mockReturnValue({ mutate: editVehicleMock, isPending: false });

    render(<VehicleForm />);

    
    fireEvent.change(screen.getByPlaceholderText('Model'), { target: { value: 'Toyota Corolla' } });

    
    fireEvent.click(screen.getByText('Edit Vehicle'));

    await waitFor(() => {
      expect(editVehicleMock).toHaveBeenCalledWith({
        plateNum: 'ABC123',
        model: 'Toyota Corolla',
        vehicleType: 0,
        driverId: 'driver-123',
      });
      expect(mockRouter.push).toHaveBeenCalledWith('/profile/vehicle');
    });
  });

  it('disables the button while saving or editing', async () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());
    const createVehicleMock = jest.fn();
    (useCreateVehicle as jest.Mock).mockReturnValue({ mutate: createVehicleMock, isPending: true });

    render(<VehicleForm />);

    
    expect(screen.getByTestId('custom-button')).toBeDisabled();
    expect(screen.getByText('Saving Vehicle...')).toBeInTheDocument();
  });

  it('shows an alert when required fields are missing', () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());

    render(<VehicleForm />);

    
    fireEvent.click(screen.getByText('Save Vehicle'));

    
    expect(window.alert).toHaveBeenCalledWith('Please fill in all fields.');
  });
});