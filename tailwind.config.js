/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 20% 98%)',
        accent: 'hsl(270 100% 60%)',
        primary: 'hsl(210 100% 50%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(210 15% 20%)',
        textSecondary: 'hsl(210 15% 40%)',
        purple: {
          50: '#f8f7ff',
          100: '#f0edff',
          200: '#e4dcff',
          300: '#d1c2ff',
          400: '#b899ff',
          500: '#9966ff',
          600: '#8844ff',
          700: '#7722ff',
          800: '#6600ff',
          900: '#5500cc',
        },
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0 0% 0% / 0.08)',
      },
      spacing: {
        lg: '16px',
        md: '8px',
        sm: '4px',
      },
      typography: {
        body: 'text-base leading-7',
        caption: 'text-sm text-textSecondary',
        display: 'text-3xl font-bold',
        heading: 'text-xl font-semibold',
      },
    },
  },
  plugins: [],
};
