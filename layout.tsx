import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from 'next-themes';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'DarulArkem - Professional Quran Learning',
    description: 'Master Quran with Tajweed, Hifz, and online courses.',
    keywords: 'Quran, Tajweed, Hifz, online learning, Islamic studies',
    metadataBase: new URL('http://localhost:3000'), // Add this line
    openGraph: {
        title: 'DarulArkem',
        description: 'Learn Quran online with expert tutors.',
        url: 'https://darularkem.com',
        siteName: 'DarulArkem',
        images: ['/images/hero-bg.jpg'],
        locale: 'en_US',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-background text-gray-900 dark:bg-dark-bg dark:text-gray-100 transition-colors duration-300`}>
        <ThemeProvider attribute="class" defaultTheme="light">
            {children}
        </ThemeProvider>
        </body>
        </html>
    );
}