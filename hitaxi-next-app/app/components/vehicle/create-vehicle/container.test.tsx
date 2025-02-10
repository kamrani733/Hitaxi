import React from 'react';
import { render, screen } from '@testing-library/react';

import VehicleForm from './container';

test('renders form with input fields and a button', () => {
  render(<VehicleForm />);

  expect(screen.getByPlaceholderText('Plate Number')).toBeTruthy();
  expect(screen.getByPlaceholderText('Model')).toBeTruthy();
  expect(screen.getByRole('combobox')).toBeTruthy();
  expect(screen.getByRole('button')).toBeTruthy();
});
