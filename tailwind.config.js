/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'primary-dark': '#3E1A1A',
                'primary-accent': '#A68A64',
                'bg-beige': '#F3efe9',
                'text-dark': '#111111',
                'btn-red': '#5D1818',
            },
            fontFamily: {
                sans: ['"Noto Sans KR"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
