/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#7e1a96',
        accent: '#9c27b0',
        'bg-light': '#f8f9fc',
        'surface-light': '#ffffff',
        'text-main': '#333333',
        'text-muted': '#757575',
        navy: '#1a237e',
        'indigo-link': '#283593',
      },
    },
  },
  plugins: [],
};
