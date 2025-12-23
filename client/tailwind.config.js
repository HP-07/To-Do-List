/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                luxury: {
                    black: '#0f0f13',
                    charcoal: '#1e1e24',
                    gold: '#D4AF37',
                    platinum: '#E0E0E0',
                    'glass-border': 'rgba(255, 255, 255, 0.1)',
                    'glass-surface': 'rgba(30, 30, 36, 0.7)',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
