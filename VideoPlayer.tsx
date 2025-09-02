'use client';
import ReactPlayer from 'react-player';

export default function VideoPlayer() {
    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Video Course</h2>
            <ReactPlayer url="path/to/video.mp4" controls />
        </div>
    );
}