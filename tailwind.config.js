/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: '#1a3a2a',
        'forest-light': '#234d38',
        'forest-dark': '#0f2419',
        moss: '#4a7c59',
        'moss-light': '#6b9e7a',
        stone: '#6b6b6b',
        'stone-light': '#8a8a8a',
        cream: '#f5f0e8',
        'cream-dark': '#e8dfd2',
        leaf: '#8fb996',
        'leaf-light': '#b5d4ba',
        'leaf-dark': '#6a9a72',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'organic': '40% 60% 60% 40% / 40% 40% 60% 60%',
        'organic-2': '60% 40% 40% 60% / 60% 60% 40% 40%',
        'blob': '30% 70% 70% 30% / 30% 30% 70% 70%',
      },
    },
  },
  plugins: [],
};
