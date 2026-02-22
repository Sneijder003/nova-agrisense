"use client";

import { useState } from 'react';

interface MicButtonProps {
    onVoiceCapture: (audioBase64: string) => void;
}

export default function MicButton({ onVoiceCapture }: MicButtonProps) {
    const [isRecording, setIsRecording] = useState(false);
    const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            const audioChunks: BlobPart[] = [];

            recorder.ondataavailable = (event) => {
                audioChunks.push(event.data);
            };

            recorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
                const reader = new FileReader();
                reader.readAsDataURL(audioBlob);
                reader.onloadend = () => {
                    const base64Audio = reader.result as string;
                    onVoiceCapture(base64Audio);
                };
                
                // Stop all tracks
                stream.getTracks().forEach(track => track.stop());
            };

            recorder.start();
            setMediaRecorder(recorder);
            setIsRecording(true);
        } catch (error) {
            console.error("Error accessing microphone:", error);
            alert("Could not access microphone. Please check permissions.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorder && isRecording) {
            mediaRecorder.stop();
            setIsRecording(false);
        }
    };

    // For demo without microphone, provide a mock option
    const useMockVoice = () => {
        // This is a simple text mock - in production, this would be actual audio
        const mockAudioBase64 = "data:audio/wav;base64,MOCK_AUDIO_DATA";
        onVoiceCapture(mockAudioBase64);
    };

    return (
        <div className="flex gap-2">
            <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                    isRecording 
                        ? 'bg-red-600 text-white animate-pulse' 
                        : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
            >
                <span className="text-xl">🎤</span>
                {isRecording ? 'Recording...' : 'Voice'}
            </button>
            
            {/* Mock button for development without mic */}
            <button
                onClick={useMockVoice}
                className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 text-sm"
                title="Use for testing without microphone"
            >
                🎵 Mock Voice
            </button>
        </div>
    );
}