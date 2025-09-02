'use client';
import { useState, useRef } from 'react';
import RecordRTC from 'recordrtc';
import { storage, ref, uploadBytes, getDownloadURL } from '../../firebase';

// Dynamically check for URL.createObjectURL in browser context
const createObjectURL = (typeof window !== 'undefined' && window.URL && window.URL.createObjectURL) ? window.URL.createObjectURL : null;

export default function TesmiiRecorder() {
    const [isRecording, setIsRecording] = useState(false);
    const [audioURL, setAudioURL] = useState('');
    const recorderRef = useRef<RecordRTC | null>(null);

    const startRecording = async () => {
        if (typeof window === 'undefined') return; // Prevent server-side execution
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new RecordRTC(stream, { type: 'audio', mimeType: 'audio/webm' });
        recorderRef.current = recorder;
        recorder.startRecording();
        setIsRecording(true);
    };

    const stopRecording = () => {
        const recorder = recorderRef.current;
        if (recorder && createObjectURL) {
            recorder.stopRecording(async () => {
                const blob = recorder.getBlob();
                setAudioURL(createObjectURL(blob)); // Use the dynamic createObjectURL
                setIsRecording(false);
                await uploadToStorage(blob);
            });
        } else {
            console.error('Recorder or URL.createObjectURL is not initialized');
        }
    };

    const uploadToStorage = async (blob: Blob) => {
        const storageRef = ref(storage, `tesmii/${Date.now()}.webm`);
        await uploadBytes(storageRef, blob);
        const url = await getDownloadURL(storageRef);
        console.log('Uploaded audio URL:', url);
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Tesmii Recorder</h2>
            <div className="space-y-4">
                {!isRecording && !audioURL && (
                    <button
                        onClick={startRecording}
                        className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 transition"
                    >
                        Start Recording
                    </button>
                )}
                {isRecording && (
                    <button
                        onClick={stopRecording}
                        className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
                    >
                        Stop Recording
                    </button>
                )}
                {audioURL && <audio controls src={audioURL} className="w-full mt-4" />}
            </div>
        </div>
    );
}