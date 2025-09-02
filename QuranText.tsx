export default function QuranText() {
    const verses = [
        "Bismillah-ir-Rahman-ir-Raheem...",
        "Alhamdu lillahi Rabbil 'Alameen...",
        // Add more verses as needed
    ];
    return (
        <div className="max-w-prose mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Quran Verses</h2>
            {verses.map((verse, index) => (
                <p key={index} className="my-2 text-lg">{verse}</p>
            ))}
        </div>
    );
}