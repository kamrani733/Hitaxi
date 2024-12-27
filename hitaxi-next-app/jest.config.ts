import type { Config } from 'jest';
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({
  dir: './',
});

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.mocks.ts'],

  // Add the moduleNameMapper to resolve the alias
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1', // Maps @/ to the root directory
  },
};

export default createJestConfig(config);
