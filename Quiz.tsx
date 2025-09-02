'use client';
import { useState } from 'react';

export default function Quiz() {
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const questions = [
        { id: 1, text: "What is Tajweed?", options: ["Pronunciation", "Memorization", "Translation"], correct: "Pronunciation" },
    ];

    const handleSubmit = () => {
        setSubmitted(true);
        const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);
        alert(`Score: ${score}/${questions.length}`);
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Quiz</h2>
            {questions.map(q => (
                <div key={q.id} className="mb-4">
                    <p>{q.text}</p>
                    {q.options.map(option => (
                        <div key={option}>
                            <input
                                type="radio"
                                id={`${q.id}-${option}`}
                                name={q.id}
                                value={option}
                                onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                            />
                            <label htmlFor={`${q.id}-${option}`}>{option}</label>
                        </div>
                    ))}
                </div>
            ))}
            <button onClick={handleSubmit} className="w-full bg-primary text-white p-2 rounded hover:bg-opacity-90 transition">Submit</button>
            {submitted && <p className="mt-4">Check your course dashboard for results.</p>}
        </div>
    );
}