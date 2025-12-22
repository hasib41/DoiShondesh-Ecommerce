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
                    50: '#FFF8E1',
                    100: '#FFECB3',
                    200: '#FFE082',
                    300: '#FFD54F',
                    400: '#FFCA28',
                    500: '#FFC107',
                    600: '#FFB300',
                    700: '#FFA000',
                    800: '#FF8F00',
                    900: '#FF6F00',
                },
                honey: {
                    50: '#FDF8F0',
                    100: '#FAEDD8',
                    200: '#F5D9AC',
                    300: '#EFC27B',
                    400: '#E9A748',
                    500: '#D4882C',
                    600: '#B56D1F',
                    700: '#8F541B',
                    800: '#73431C',
                    900: '#5F381A',
                },
                earth: {
                    50: '#F5F5F0',
                    100: '#E8E4D9',
                    200: '#D4CCBA',
                    300: '#BCB094',
                    400: '#A69776',
                    500: '#8B7355',
                    600: '#6B5644',
                    700: '#544336',
                    800: '#3D312A',
                    900: '#2A2220',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Playfair Display', 'Georgia', 'serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
        },
    },
    plugins: [],
}
