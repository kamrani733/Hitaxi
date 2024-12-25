/* eslint-disable no-undef */
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import LogoutModal from './logout-modal';

describe('LogoutModal', () => {
  it('renders correctly when openMobileModal is true', () => {
    render(
      <LogoutModal
        openMobileModal={true}
        setOpenMobileModal={() => {}}
        handleLogout={() => {}}
      />
    );

    // Check if modal content is rendered
    expect(
      screen.getByRole('heading', { name: /logout/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /are you sure you want to log out\?/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /yes, logout/i })
    ).toBeInTheDocument();
  });

  it('calls handleLogout when "Yes, Logout" button is clicked', () => {
    const handleLogout = jest.fn();
    render(
      <LogoutModal
        openMobileModal={true}
        setOpenMobileModal={() => {}}
        handleLogout={handleLogout}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /yes, logout/i }));
    expect(handleLogout).toHaveBeenCalledTimes(1);
  });

  it('calls setOpenMobileModal when "Cancel" button is clicked', () => {
    const setOpenMobileModal = jest.fn();
    render(
      <LogoutModal
        openMobileModal={true}
        setOpenMobileModal={setOpenMobileModal}
        handleLogout={() => {}}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(setOpenMobileModal).toHaveBeenCalledWith(false);
  });
});
