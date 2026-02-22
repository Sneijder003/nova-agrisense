import { NextResponse } from 'next/server';
import { analyzeImage } from '@/lib/nova';

export async function POST(req: Request) {
    try {
        const { imageBase64, question } = await req.json();
        
        if (!imageBase64) {
            return NextResponse.json({ 
                error: "Image is required" 
            }, { status: 400 });
        }

        // Default question if none provided
        const prompt = question || `Analyze this crop image from a Rwandan farm.
        Identify any diseases, pests, or nutrient deficiencies you see.
        Provide simple, actionable advice for the farmer.`;

        const diagnosis = await analyzeImage(imageBase64, prompt);
        
        return NextResponse.json({ 
            diagnosis,
            success: true 
        });
        
    } catch (error) {
        console.error("Image API Error:", error);
        return NextResponse.json({ 
            error: "Failed to analyze image",
            diagnosis: "Sorry, I couldn't analyze the image. Please try again." 
        }, { status: 500 });
    }
}