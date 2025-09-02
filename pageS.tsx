'use client';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import AuthForm from '../../components/auth/AuthForm';

export default function Signup() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 flex items-center justify-center bg-background dark:bg-dark-bg">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
                    <h1 className="text-3xl font-bold text-primary text-center mb-6">Sign Up</h1>
                    <AuthForm isLogin={false} />
                </div>
            </main>
            <Footer dateTime={new Date()} />
        </div>
    );
}