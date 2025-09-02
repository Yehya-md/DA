'use client';
import { useState } from 'react';

export default function ContactSection() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submission
        alert('Thank you for your message!');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-primary mb-6">Contact Us</h2>
                <p className="text-center text-gray-600 dark:text-gray-300 mb-8">+251 933 80 7447 | info@darularkem.com</p>
                <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
                    <input
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary"
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary"
                        required
                    />
                    <textarea
                        placeholder="Message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary"
                        rows={4}
                        required
                    />
                    <button
                        type="submit"
                        className="w-full bg-secondary text-white p-3 rounded-lg hover:bg-accent transition"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}