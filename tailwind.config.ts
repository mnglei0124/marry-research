import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F0',
        blush: '#FFE4E1',
        'warm-beige': '#F5E6D3',
        'soft-lavender': '#E6E6FA',
        'soft-pink': '#FFC1CC',
        'warm-gray': '#F7F5F3',
        'text-primary': '#4A4A4A',
        'text-secondary': '#6B6B6B',
        'accent-rose': '#FFB6C1',
        'accent-peach': '#FFDAB9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Quicksand', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(0, 0, 0, 0.06)',
        medium: '0 4px 16px rgba(0, 0, 0, 0.08)',
        large: '0 8px 24px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};

export default config;
