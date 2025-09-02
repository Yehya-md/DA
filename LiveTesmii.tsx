'use client';

export default function LiveTesmii() {
    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Live Tesmii Session</h2>
            <p>Book a live session with your teacher.</p>
            <button
                className="w-full bg-primary text-white p-2 rounded hover:bg-opacity-90 transition"
            >
                Book Slot
            </button>
        </div>
    );
}