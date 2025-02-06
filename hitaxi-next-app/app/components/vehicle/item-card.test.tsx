/* eslint-disable no-undef */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import { useRouter } from 'next/navigation';
import { ItemCard } from './item-card';
import { useDeleteVehicle } from '@/app/hooks/useDeleteVehicle';


interface DeleteModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  Title: string;
  DeleteHandler: (onClose: () => void) => void;
}

const DeleteModal = (props: DeleteModalProps) => (
  <div data-testid="delete-modal" className={props.isOpen ? 'visible' : 'hidden'}>
    <p>{props.Title}</p>
    <button onClick={props.onOpenChange}>Close</button>
    <button onClick={() => props.DeleteHandler(() => null)}>Delete</button>
  </div>
);
DeleteModal.displayName = 'DeleteModal'; 

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('../common/modal/delete-modal', () => DeleteModal);


jest.mock('@/app/hooks/useDeleteVehicle', () => ({
  useDeleteVehicle: jest.fn(() => ({
    mutate: jest.fn(),
    mutateAsync: jest.fn(), 
    isPending: false,
    data: undefined, 
    error: null, 
  })),
}));

jest.mock('@nextui-org/react', () => {
  const useDisclosure = jest.fn().mockReturnValue({
    isOpen: false,
    onOpen: jest.fn(),
    onClose: jest.fn(),
    onOpenChange: jest.fn(),
  });

  return {
    useDisclosure: Object.assign(useDisclosure, { displayName: 'useDisclosure' }),
  };
});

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

  it('calls the delete handler when "Delete" is confirmed', async () => {
    const mockMutate = jest.fn();
    const mockMutateAsync = jest.fn(); 

    
    jest.mocked(useDeleteVehicle).mockReturnValue({
      mutate: mockMutate,
      mutateAsync: mockMutateAsync, 
      isPending: false,
      data: undefined,
      error: null,
    });

    render(<ItemCard ItemObj={mockItemObj} />);
    const moreIcon = screen.getByRole('button', { name: /more/i });
    fireEvent.click(moreIcon);

    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);

    const confirmDeleteButton = screen.getByText('Delete');
    fireEvent.click(confirmDeleteButton);

    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        { VehicleId: '1' },
        expect.objectContaining({ onSuccess: expect.any(Function) })
      );
    });
  });
});