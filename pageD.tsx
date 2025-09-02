'use client';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Dashboard() {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem('user');
        if (!user) {
            router.push('/login');
        } else {
            setIsAuthenticated(true);
        }
    }, [router]);

    if (!isAuthenticated) return null;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="py-16 bg-background">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="container mx-auto px-6 text-center"
                >
                    <h1 className="text-4xl font-bold text-primary mb-6">Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">Welcome! Access your courses and progress here.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
                        >
                            <h3 className="text-xl font-semibold text-primary">My Courses</h3>
                            <p className="text-gray-600 dark:text-gray-300">View enrolled courses.</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
                        >
                            <h3 className="text-xl font-semibold text-primary">Progress</h3>
                            <p className="text-gray-600 dark:text-gray-300">Track your learning journey.</p>
                        </motion.div>
                    </div>
                    <button
                        onClick={() => {
                            localStorage.removeItem('user');
                            router.push('/');
                        }}
                        className="mt-6 bg-accent text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition"
                    >
                        Logout
                    </button>
                </motion.div>
            </main>
            <Footer dateTime={new Date()} />
        </div>
    );
}