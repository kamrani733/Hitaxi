import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import { useRouter } from 'next/navigation';
import { ItemCard } from './item-card';

interface DeleteModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  Title: string;
  DeleteHandler: (onClose: () => void) => void;
}

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('../common/modal/delete-modal', () => {
  return (props: DeleteModalProps) => (
    <div data-testid="delete-modal" className={props.isOpen ? 'visible' : 'hidden'}>
      <p>{props.Title}</p>
      <button onClick={props.onOpenChange}>Close</button>
      <button onClick={() => props.DeleteHandler(() => null)}>Delete</button>
    </div>
  );
});

jest.mock('@/app/hooks/useDeleteVehicle', () => ({
  useDeleteVehicle: jest.fn(() => ({
    mutate: jest.fn(),
    isPending: false,
  })),
}));

jest.mock('@nextui-org/react', () => ({
  useDisclosure: jest.fn(() => ({
    isOpen: false,
    onOpen: jest.fn(),
    onClose: jest.fn(),
    onOpenChange: jest.fn(),
  })),
}));

describe('ItemCard Component', () => {
  const mockItemObj = {
    id: '1',
    driverId: 'driver-1',
    model: 'Toyota Camry',
    plateNum: 'ABC123',
    vehicleType: 0,
    numTrip: 10,
    status: 0,
    confirmedStatus: 1,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the card with correct details', () => {
    render(<ItemCard ItemObj={mockItemObj} />);

    expect(screen.getByText('Toyota Camry')).toBeInTheDocument();
    expect(screen.getByText('Type: Sedan')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
  });
});
