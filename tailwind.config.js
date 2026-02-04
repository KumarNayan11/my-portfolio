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
                terminal: {
                    bg: '#020617',
                    surface: '#0f172a',
                    border: '#1e293b',
                    text: '#e2e8f0',
                    muted: '#94a3b8',
                    accent: '#22d3ee',
                    green: '#10b981',
                    glow: '#06b6d4',
                },
            },
            fontFamily: {
                mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
            },
            animation: {
                'cursor-blink': 'cursor-blink 1.2s step-end infinite',
                'fade-in': 'fade-in 0.6s ease-out',
                'slide-up': 'slide-up 0.5s ease-out',
            },
            keyframes: {
                'cursor-blink': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'slide-up': {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
