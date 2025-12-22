/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: { 500: '#FFC107', 600: '#FFB300', 700: '#FFA000' },
                honey: { 500: '#D4882C', 600: '#B56D1F' },
                earth: { 50: '#F5F5F0', 100: '#E8E4D9', 600: '#6B5644', 800: '#3D312A', 900: '#2A2220' }
            }
        }
    },
    plugins: []
}
