import { heroui } from "@heroui/theme";
import type { Config } from 'tailwindcss';

const config: Config = {
  plugins: [heroui()],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/theme/dist/components/(button|calendar|checkbox|modal|select|skeleton|tabs|popover|ripple|spinner|form|listbox|divider|scroll-shadow).js",
  ],
  theme: {
    extend: {
      screens: {
        'x-360': '360px',
        xs: '475px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
      fontFamily: {
        urbanist: ['Urbanist', 'sans-serif'],
      },
      zIndex: {
        500: '500',
      },
      fontSize: {
        sx: '0.48rem',
        smx: '0.6rem',
        sml: '0.65rem',
        mds: '0.75rem',
      'special': '1rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        primary: '#FEBB1B',
        Gray: '#424242',
        primary100: '#FFF8E8',
        primary200: '#FFE4A4',
        statusBox: '#7575751F',
        secondary:'#f6e05e',
        dark1: '#181A20',
        dark2: '#1F222A',
        dark3: '#35383F',
        dark4: '#4A4E5A',
        dark5: '#6B6E7A',
        dark6: '#9CA3AF',
        dark7: '#C4C6CC',
        dark8: '#E2E4E9',
        dark9: '#1f2937',
        dark10: '#E0E0E0',
        dark11:'#cecccc',
        light0: '#FAFAFA',
        light1: '#F5F7FA',
        light2: '#F9FAFB',
        light3: '#FDFDFD',
        light4: '#F5F7FA',
        light5: '#F9FAFB',
        light6: '#FDFDFD',
        light7: '#F5F7FA',
        light8: '#F9FAFB',
        light9: '#FEBB1B14',
        error: '#F75555',
        success: '#4AAF57',
        light10: '#FFF8E8',
        light11: '#FAFAFA',
      },
      boxShadow: {
        custom: '4px 8px 24px 0px rgba(254, 187, 27, 0.25)',
        customLight: '0px 4px 60px 0px #04060F0D',
      },
      animation: {
        'opacity-show': 'opacity-show 1s ease-in-out',
        'spin-infinite': 'spin 9s linear infinite',
        'spin-infinite-reverse': 'spin 9s linear infinite reverse',
        blink: 'blink 2s infinite ',
        'blink-light': 'blink-light 2s infinite ',
      },
      keyframes: {
        'opacity-show': {
          '0%': { transform: 'scale(1)', opacity: '0' },
          '80%': { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'blink-light': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  darkMode: 'selector',
};
export default config;
