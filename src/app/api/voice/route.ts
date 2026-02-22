import { NextResponse } from 'next/server';
import { processVoiceAudio } from '@/lib/nova';

export async function POST(req: Request) {
    try {
        const { audioBase64 } = await req.json();
        
        if (!audioBase64) {
            return NextResponse.json({ 
                error: "Audio data is required" 
            }, { status: 400 });
        }

        // Process the voice through Nova Sonic (mocked for now)
        const response = await processVoiceAudio(audioBase64);
        const parsed = JSON.parse(response);
        
        return NextResponse.json({ 
            text: parsed.text,
            audio: parsed.audio, // Will be null for now
            success: true 
        });
        
    } catch (error) {
        console.error("Voice API Error:", error);
        return NextResponse.json({ 
            error: "Failed to process voice",
            text: "Sorry, I couldn't process your voice request." 
        }, { status: 500 });
    }
}

// Optional: Handle GET requests for testing
export async function GET() {
    return NextResponse.json({ 
        message: "Voice API is ready. Send POST requests with audioBase64.",
        status: "active" 
    });
}