/* eslint-disable no-undef */

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import HeroCard from './hero-card';

const CarIcon = () => <svg data-testid="car-icon" />;
CarIcon.displayName = 'CarIcon';

const PlateIcon = () => <svg data-testid="plate-icon" />;
PlateIcon.displayName = 'PlateIcon';

jest.mock('@/public/svg/vehicle/car.svg', () => CarIcon);
jest.mock('@/public/svg/vehicle/plate.svg', () => PlateIcon);

describe('HeroCard Component', () => {
  const mockDetail = {
    carName: 'Toyota Camry',
    type: 'Sedan',
    plate: 'ABC123',
  };

  it('renders placeholder content when Detail prop is not provided', () => {
    render(<HeroCard />);
    expect(screen.getByText('.................')).toBeInTheDocument();
    expect(screen.getAllByText('.................').length).toBe(3);
  });

  it('renders vehicle details when Detail prop is provided', () => {
    render(<HeroCard Detail={mockDetail} />);
    expect(screen.getByText('Toyota Camry')).toBeInTheDocument();
    expect(screen.getByText('Sedan')).toBeInTheDocument();
    expect(screen.getByText('ABC123')).toBeInTheDocument();
  });

  it('renders CarIcon when Detail prop is provided', () => {
    render(<HeroCard Detail={mockDetail} />);
    expect(screen.getByTestId('car-icon')).toBeInTheDocument();
  });

  it('renders PlateIcon when Detail prop is provided', () => {
    render(<HeroCard Detail={mockDetail} />);
    expect(screen.getByTestId('plate-icon')).toBeInTheDocument();
  });

  it('renders placeholder icons when Detail prop is not provided', () => {
    render(<HeroCard />);
    expect(screen.getByTestId('car-icon')).toBeInTheDocument();
    expect(screen.getByTestId('plate-icon')).toBeInTheDocument();
  });
});
