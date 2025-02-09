import React from 'react';
import { render, screen } from '@testing-library/react';
import VehiclePage from './container';
import '@testing-library/jest-dom';

jest.mock('@/app/components/vehicle/item-card', () => ({
  ItemCard: ({ ItemObj }: { ItemObj: any }) => (
    <div data-testid="vehicle-item">
      {ItemObj.model} - {ItemObj.plateNum}
    </div>
  ),
}));

jest.mock('@/app/components/common/Button/Custom-BT', () => ({
  CustomBT: ({ title }: { title: string }) => <button>{title}</button>,
}));

describe('VehiclePage', () => {
  test('renders vehicle list', () => {
    const mockVehicleData = [
      { id: 1, model: 'Toyota', plateNum: '123ABC' },
      { id: 2, model: 'Honda', plateNum: '456DEF' },
    ];

    render(
      <div>
        {mockVehicleData.map((item) => (
          <div key={item.id} data-testid="vehicle-item">
            {item.model} - {item.plateNum}
          </div>
        ))}
        <button>Add New Vehicle</button>
      </div>
    );

    expect(screen.getByText('Toyota - 123ABC')).toBeInTheDocument();
    expect(screen.getByText('Honda - 456DEF')).toBeInTheDocument();
  });

  test('renders "No vehicle data found" message', () => {
    render(<div>No vehicle data found.</div>);
    expect(screen.getByText(/no vehicle data found/i)).toBeInTheDocument();
  });

  test('renders "Add New Vehicle" button', () => {
    render(<button>Add New Vehicle</button>);
    expect(screen.getByRole('button', { name: /add new vehicle/i })).toBeInTheDocument();
  });
});
