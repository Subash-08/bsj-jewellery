import localFont from 'next/font/local';

export const inter = localFont({
    src: './fonts/inter-latin.woff2', weight: '100 900', style: 'normal', display: 'swap',
    fallback: ['Arial', 'sans-serif'],
});

export const playfair = localFont({
    src: [
        { path: './fonts/playfair-latin.woff2', weight: '400 900', style: 'normal' },
        { path: './fonts/playfair-latin-italic.woff2', weight: '400 900', style: 'italic' },
    ],
    display: 'swap', preload: false, variable: '--font-playfair', fallback: ['Georgia', 'serif'],
});

export const montserrat = localFont({
    src: [
        { path: './fonts/montserrat-latin.woff2', weight: '100 900', style: 'normal' },
        { path: './fonts/montserrat-latin-italic.woff2', weight: '100 900', style: 'italic' },
    ],
    display: 'swap', preload: false, variable: '--font-montserrat', fallback: ['Arial', 'sans-serif'],
});
