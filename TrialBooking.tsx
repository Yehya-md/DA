'use client';
import { useState } from 'react';

export default function TrialBooking() {
    const [selectedTime, setSelectedTime] = useState('');
    const [teacherGender, setTeacherGender] = useState('any');

    const handleBook = () => {
        // Mock booking
        alert(`Trial booked for ${selectedTime} with ${teacherGender} teacher.`);
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Book Free Trial</h2>
            <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} className="w-full p-2 border rounded">
                <option value="">Select Time</option>
                <option value="10:00 AM EAT">10:00 AM EAT</option>
                <option value="2:00 PM EAT">2:00 PM EAT</option>
            </select>
            <select value={teacherGender} onChange={(e) => setTeacherGender(e.target.value)} className="w-full p-2 border rounded mt-2">
                <option value="any">Any Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
            </select>
            <button onClick={handleBook} className="w-full bg-primary text-white p-2 rounded hover:bg-opacity-90 transition mt-4">Book Trial</button>
        </div>
    );
}