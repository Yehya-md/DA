'use client';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

export default function About() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="py-16 bg-background">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl font-bold text-primary mb-6">About Us</h1>
                    <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        DarulArkem, established in 2007, is a premier online platform for Quran education. We
                        offer personalized learning with certified tutors across 10+ countries, focusing on
                        Tajweed, Hifz, and Islamic Studies.
                    </p>
                </div>
            </main>
            <Footer dateTime={new Date()} />
        </div>
    );
}