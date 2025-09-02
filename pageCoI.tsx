'use client';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import { useParams } from 'next/navigation';
import CourseDetailSection from '../../../components/courses/CourseDetailSection';
import TesmiiSection from '../../../components/tesmii/TesmiiSection';

// Define the interface for course data
interface CourseData {
    title: string;
    videos: string[];
    texts: string[];
}

// Add index signature to courseData
const courseData: { [key: string]: CourseData } = {
    '1': { title: 'Tajweed Mastery', videos: ['Lesson 1', 'Lesson 2'], texts: ['Guide 1', 'Guide 2'] },
    '2': { title: 'Quran Memorization', videos: ['Memorization 1', 'Memorization 2'], texts: ['Hifz 1', 'Hifz 2'] },
    '3': { title: 'Islamic Studies', videos: ['Intro 1'], texts: ['Study 1'] },
};

export default function CourseDetail() {
    const { id } = useParams();
    const course = courseData[id as string] || { title: 'Course Not Found', videos: [], texts: [] };

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main>
                <CourseDetailSection {...course} />
                <TesmiiSection />
            </main>
            <Footer dateTime={new Date()} />
        </div>
    );
}