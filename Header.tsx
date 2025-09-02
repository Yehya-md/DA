'use client';
import { signOut } from 'firebase/auth';
import { User } from 'firebase/auth';
import { auth } from '@/firebase';

interface HeaderProps {
    user?: User | null;
}

export default function Header({ user }: HeaderProps) {
    const handleLogout = async () => {
        await signOut(auth);
    };

    return (
        <header className="bg-primary text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">DarulArkem</h1>
                <div>
                    {user ? (
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    ) : (
                        <span className="text-sm">Please login to access features</span>
                    )}
                </div>
            </div>
        </header>
    );
}