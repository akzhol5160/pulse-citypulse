import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#0D1020', surface: '#15182B', tangerine: '#FF754A', lilac: '#BDB0FF', aqua: '#B2F0DA' },
    fontFamily: { sans: ['Arial', 'Helvetica', 'sans-serif'] }
  } },
  plugins: []
};
export default config;
