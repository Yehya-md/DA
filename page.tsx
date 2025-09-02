'use client';
import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import Header from '../components/layout/Header';
import HeroSection from '../components/layout/HeroSection';
import AboutSection from '../components/layout/AboutSection';
import ContactSection from '../components/layout/ContactSection';
import Footer from '../components/layout/Footer';
import InstructionVideo from '../components/layout/InstructionVideo';
import QuranText from '../components/layout/QuranText';
import ProfileSetup from '../components/auth/ProfileSetup';
import CourseSection from '../components/courses/CourseSection';
import VideoPlayer from '../components/courses/VideoPlayer';
import Quiz from '../components/courses/Quiz';
import Payment from '../components/courses/Payment';
import Certificate from '../components/courses/Certificate';
import TesmiiRecorder from '../components/tesmii/TesmiiRecorder';
import LiveTesmii from '../components/tesmii/LiveTesmii';
import Feedback from '../components/tesmii/Feedback';
import ProgressChart from '../components/tesmii/ProgressChart';
import MemorizationTool from '../components/tesmii/MemorizationTool';
import TeacherDashboard from '../components/interaction/TeacherDashboard';
import CommunityForum from '../components/interaction/CommunityForum';
import Support from '../components/support/Support';
import TrialBooking from '../components/support/TrialBooking';
import { auth } from '@/firebase';
import Link from 'next/link';

export default function Home() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            setUser(user);
        });
        return () => unsubscribe();
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <Header user={user} />
            <main>
                <HeroSection />
                <CourseSection />
                <AboutSection />
                <ContactSection />
                {!user ? (
                    <>
                        <div className="text-center mt-8">
                            <Link href="/login" className="bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90 transition">
                                Login
                            </Link>
                            <Link href="/signup" className="ml-4 bg-secondary text-white px-6 py-2 rounded hover:bg-opacity-90 transition">
                                Sign Up
                            </Link>
                        </div>
                    </>
                ) : !localStorage.getItem('profile') ? (
                    <ProfileSetup />
                ) : (
                    <>
                        <TrialBooking />
                        <TesmiiRecorder />
                        <LiveTesmii />
                        <Feedback />
                        <Payment />
                        <VideoPlayer />
                        <InstructionVideo />
                        <QuranText />
                        <Quiz />
                        <ProgressChart />
                        {localStorage.getItem('role') === 'ustaz' && <TeacherDashboard />}
                        <MemorizationTool />
                        <Certificate />
                        <CommunityForum />
                        <Support />
                    </>
                )}
            </main>
            <Footer dateTime={new Date()} />
        </div>
    );
}