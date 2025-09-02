'use client';
import { motion } from 'framer-motion';

export default function TesmiiSection() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md text-center"
        >
            <h2 className="text-3xl font-bold text-primary mb-4">Interactive Listening Practice</h2>
            <p className="text-gray-600 mb-6">Enhance your recitation with real-time feedback.</p>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-secondary text-white px-6 py-3 rounded-lg hover:bg-accent transition"
            >
                Start Practice
            </motion.button>
        </motion.section>
    );
}