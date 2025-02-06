/* eslint-disable no-undef */

import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import VehiclePage from './container';
import { useGetVehicle } from '@/app/hooks/useVehicle';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('@/app/hooks/useVehicle', () => ({
  useGetVehicle: jest.fn(() => ({
    vehicle: null,
    isLoading: false,
    isError: false,
    error: null,
  })),
}));

jest.mock('@/app/components/vehicle/item-card', () => ({
  ItemCard: ({ ItemObj }: { ItemObj: any }) => (
    <div data-testid="item-card" key={ItemObj.id}>
      <p>{ItemObj.model}</p>
    </div>
  ),
}));

jest.mock('@/app/components/common/Button/Custom-BT', () => ({
  CustomBT: ({ title, disabled }: { title: string; disabled?: boolean }) => (
    <button data-testid="custom-button" disabled={disabled}>
      {title}
    </button>
  ),
}));

describe('VehiclePage Component', () => {
  const mockVehicleData = [
    {
      id: '1',
      driverId: 'driver-1',
      model: 'Toyota Camry',
      plateNum: 'ABC123',
      vehicleType: 0,
      numTrip: 10,
      status: 0,
      confirmedStatus: 1,
    },
    {
      id: '2',
      driverId: 'driver-2',
      model: 'Honda Civic',
      plateNum: 'XYZ789',
      vehicleType: 1,
      numTrip: 5,
      status: 1,
      confirmedStatus: 2,
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders a spinner while loading', () => {
    (useGetVehicle as jest.Mock).mockReturnValue({
      vehicle: null,
      isLoading: true,
      isError: false,
      error: null,
    });

    render(<VehiclePage />);

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('displays an error message if there is an error', () => {
    (useGetVehicle as jest.Mock).mockReturnValue({
      vehicle: null,
      isLoading: false,
      isError: true,
      error: { message: 'Failed to fetch vehicles' },
    });

    render(<VehiclePage />);

    expect(screen.getByText('Error: Failed to fetch vehicles')).toBeInTheDocument();
  });

  it('renders vehicle cards when data is available', async () => {
    (useGetVehicle as jest.Mock).mockReturnValue({
      vehicle: mockVehicleData,
      isLoading: false,
      isError: false,
      error: null,
    });

    render(<VehiclePage />);

    await waitFor(() => {
      expect(screen.getByText('Toyota Camry')).toBeInTheDocument();
      expect(screen.getByText('Honda Civic')).toBeInTheDocument();
    });
  });

  it('displays "No vehicle data found" when no data is available', async () => {
    (useGetVehicle as jest.Mock).mockReturnValue({
      vehicle: [],
      isLoading: false,
      isError: false,
      error: null,
    });

    render(<VehiclePage />);

    await waitFor(() => {
      expect(screen.getByText('No vehicle data found.')).toBeInTheDocument();
    });
  });

  it('disables the "Add New Vehicle" button when the maximum limit is reached', async () => {
    (useGetVehicle as jest.Mock).mockReturnValue({
      vehicle: Array(4).fill(mockVehicleData[0]),
      isLoading: false,
      isError: false,
      error: null,
    });

    render(<VehiclePage />);

    await waitFor(() => {
      const addButton = screen.getByTestId('custom-button');
      expect(addButton).toBeDisabled();
      expect(addButton).toHaveTextContent('Add New Vehicle');
    });
  });

  it('enables the "Add New Vehicle" button when the maximum limit is not reached', async () => {
    (useGetVehicle as jest.Mock).mockReturnValue({
      vehicle: Array(3).fill(mockVehicleData[0]),
      isLoading: false,
      isError: false,
      error: null,
    });

    render(<VehiclePage />);

    await waitFor(() => {
      const addButton = screen.getByTestId('custom-button');
      expect(addButton).not.toBeDisabled();
      expect(addButton).toHaveTextContent('Add New Vehicle');
    });
  });
});
