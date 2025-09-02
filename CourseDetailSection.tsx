'use client';
import { motion } from 'framer-motion';

interface CourseDetailSectionProps {
    title: string;
    videos: string[];
    texts: string[];
}

export default function CourseDetailSection({ title, videos, texts }: CourseDetailSectionProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md"
        >
            <h2 className="text-3xl font-bold text-primary mb-4 text-center">{title}</h2>
            <div className="space-y-4">
                <div>
                    <h3 className="text-xl font-semibold">Video Lessons</h3>
                    <ul className="list-disc pl-5">
                        {videos.map((video, index) => (
                            <li key={index} className="text-gray-600">{video}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Text Materials</h3>
                    <ul className="list-disc pl-5">
                        {texts.map((text, index) => (
                            <li key={index} className="text-gray-600">{text}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
}