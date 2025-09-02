'use client';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import ContactSection from '../../components/layout/ContactSection';

export default function Contact() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main>
                <ContactSection />
            </main>
            <Footer dateTime={new Date()} />
        </div>
    );
}