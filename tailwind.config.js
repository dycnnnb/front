/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        blackc: '#000000',
        whitec: '#fff',
        bgcolor: '#052945',
        'bgcolor-light': '#166cb3', // +25% Lightness (approx)
        brcolor: '#ef9e03',
        'brcolor-light': '#fcd67c', // +25% Lightness
        paracolor: '#555555',
        'paracolor-light': '#949494', // +25% Lightness
        titlecolor: '#052945',
        'titlecolor-light': '#166cb3', // Same as bgcolor-light
        linkcolor: '#ef9e03',
        'linkcolor-light': '#fcd67c', // +25% Lightness
        sectionbg: '#F1EEE8',
        'main-yellow': '#d48806',
      },
      backgroundImage: {
        'main-yellow-gradient': 'linear-gradient(to right, #f5af19, #f12711)',
        'text-yellow-gradient': 'linear-gradient(45deg, #b88746, #fdf5a6, #b88746)',
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      fontFamily: {
        smiley: ['SmileySans', 'sans-serif'],
        foxi: ['FoxiTi', 'sans-serif'],
        barlow: ['var(--font-barlow)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
