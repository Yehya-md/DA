'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfileSetup() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [timezone, setTimezone] = useState('');
    const [goals, setGoals] = useState('');
    const router = useRouter();

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        // Mock profile save; use Firestore in production
        localStorage.setItem('profile', JSON.stringify({ name, age, timezone, goals }));
        router.push('/dashboard');
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Complete Your Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Age (min 5)"
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    placeholder="Time Zone (e.g., EAT)"
                    className="w-full p-2 border rounded"
                    required
                />
                <textarea
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="Learning Goals"
                    className="w-full p-2 border rounded"
                    required
                />
                <button
                    type="submit"
                    className="w-full bg-primary text-white p-2 rounded hover:bg-opacity-90 transition"
                >
                    Save Profile
                </button>
            </form>
        </div>
    );
}