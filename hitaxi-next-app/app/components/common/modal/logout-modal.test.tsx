/* eslint-disable no-undef */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import LogoutModal from './logout-modal';

describe('LogoutModal Component', () => {
  const mockSetOpenMobileModal = jest.fn();
  const mockHandleLogout = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly when open', () => {
    render(
      <LogoutModal
        openMobileModal={true}
        setOpenMobileModal={mockSetOpenMobileModal}
        handleLogout={mockHandleLogout}
      />
    );

    expect(screen.getByText('Logout')).toBeInTheDocument();
    expect(
      screen.getByText('Are you sure you want to log out?')
    ).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
    expect(screen.getByText('Yes, Logout')).toBeInTheDocument();
  });

  it('calls setOpenMobileModal with false when "Cancel" is clicked', () => {
    render(
      <LogoutModal
        openMobileModal={true}
        setOpenMobileModal={mockSetOpenMobileModal}
        handleLogout={mockHandleLogout}
      />
    );

    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);

    expect(mockSetOpenMobileModal).toHaveBeenCalledWith(false);
  });

  it('calls handleLogout when "Yes, Logout" is clicked', () => {
    render(
      <LogoutModal
        openMobileModal={true}
        setOpenMobileModal={mockSetOpenMobileModal}
        handleLogout={mockHandleLogout}
      />
    );

    const logoutButton = screen.getByText('Yes, Logout');
    fireEvent.click(logoutButton);

    expect(mockHandleLogout).toHaveBeenCalledTimes(1);
  });
});
