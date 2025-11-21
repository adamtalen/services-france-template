/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#1e3a8a', // Blue 900 (Deep Navy)
                    light: '#2563eb',   // Blue 600
                    dark: '#172554',    // Blue 950
                },
                secondary: {
                    DEFAULT: '#00b4d8', // Cerulean (Bright Water Blue)
                    light: '#48cae4',   // Lighter Blue
                    dark: '#0096c7',    // Darker Cerulean
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
