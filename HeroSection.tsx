import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
    return (
        <section className="bg-[url('/images/hero-bg.jpg')] bg-cover bg-center text-white py-20 relative">
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-6xl font-bold mb-4"
                >
                    Master Quran Online
                </motion.h1>
                <p className="text-xl mb-6">Learn Tajweed, Hifz, and Islamic Studies with Expert Tutors</p>
                <Link
                    href="/courses"
                    className="inline-block bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent transition"
                >
                    Explore Courses
                </Link>
            </div>
        </section>
    );
}