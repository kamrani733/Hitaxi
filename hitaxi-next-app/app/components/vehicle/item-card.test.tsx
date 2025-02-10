import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ItemCard } from './item-card';

const mockItem = {
  id: '1',
  driverId: 'driver123',
  plateNum: '123ABC',
  model: 'Toyota Corolla',
  vehicleType: 1,
  numTrip: 5,
  status: 2,
  confirmedStatus: 1,
};

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe('ItemCard Component', () => {
  test('renders item details correctly', () => {
    render(<ItemCard ItemObj={mockItem} />);

    expect(screen.getByText('Toyota Corolla')).toBeInTheDocument();
  });

  test('toggles dropdown menu on button click', () => {
    render(<ItemCard ItemObj={mockItem} />);

    const moreButton = screen.getByRole('separator');
    fireEvent.click(moreButton);

    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  test('displays correct status badge', () => {
    render(<ItemCard ItemObj={mockItem} />);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });
});
