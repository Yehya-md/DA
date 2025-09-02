'use client';
import { useState } from 'react';

export default function CourseSection() {
    const [enrolled, setEnrolled] = useState(false);

    const handleEnroll = () => {
        // Mock enrollment
        setEnrolled(true);
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Courses</h2>
            <p>Tajweed Course - $44.99/month</p>
            <button
                onClick={handleEnroll}
                className="w-full bg-primary text-white p-2 rounded hover:bg-opacity-90 transition"
            >
                Enroll
            </button>
            {enrolled && <p>Enrolled successfully! Access your dashboard.</p>}
        </div>
    );
}