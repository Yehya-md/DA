'use client';

export default function Support() {
    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Support</h2>
            <p>24/7 support: contact@darularkem.com</p>
            <textarea className="w-full p-2 border rounded" placeholder="Your issue" />
            <button
                className="w-full bg-primary text-white p-2 rounded hover:bg-opacity-90 transition mt-4"
            >
                Submit
            </button>
        </div>
    );
}