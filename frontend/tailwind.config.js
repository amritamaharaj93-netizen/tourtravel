/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  corePlugins: {
    // Disable Tailwind Preflight so Bootstrap 5 Reboot & typography remain consistent
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        wanderly: {
          navy: '#102A43',
          teal: '#0E8A83',
          coral: '#F28C6B',
          bg: '#F5F7F8',
          sand: '#F2E8D5',
          ink: '#243B53',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 16px 40px -12px rgba(16, 42, 67, 0.12)',
        card: '0 10px 30px -10px rgba(16, 42, 67, 0.08)',
      },
    },
  },
  plugins: [],
};
