'use client';
import ReactPlayer from 'react-player';

export default function InstructionVideo() {
    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Instruction Video</h2>
            <ReactPlayer
                url="/videos/instruction.mp4" // Replace with your video path or Firebase Storage URL
                controls
                width="100%"
                height="auto"
                config={{ file: { attributes: { poster: "/images/placeholder.jpg" } } }} // Optional poster image
            />
        </div>
    );
}