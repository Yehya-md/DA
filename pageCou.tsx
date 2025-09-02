'use client';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
// Note: CourseCard.tsx was not in the reverted state; assuming it’s a new component. Remove or define it.
const courses = [
    { id: '1', title: 'Tajweed Mastery', description: 'Perfect your Quranic recitation.' },
    { id: '2', title: 'Quran Memorization', description: 'Hifz course for all levels.' },
    { id: '3', title: 'Islamic Studies', description: 'Deep dive into Islamic knowledge.' },
];

export default function Courses() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="py-16 bg-background">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl font-bold text-primary text-center mb-10">Our Courses</h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {courses.map((course) => (
                            // Placeholder: Replace with actual CourseCard if defined
                            <div key={course.id} className="bg-white p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold">{course.title}</h3>
                                <p className="text-gray-600">{course.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer dateTime={new Date()} />
        </div>
    );
}