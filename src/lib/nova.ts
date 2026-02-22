import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

// Initialize the Bedrock client
const client = new BedrockRuntimeClient({ 
    region: process.env.AWS_REGION || 'us-east-1'
});

export async function askNovaLite(prompt: string): Promise<string> {
    try {
        console.log("Asking Nova Lite with prompt:", prompt);
        
        const command = new InvokeModelCommand({
            modelId: "amazon.nova-lite-v1:0",
            body: JSON.stringify({
                inputText: prompt,
                textGenerationConfig: {
                    maxTokenCount: 512,
                    temperature: 0.7,
                    topP: 0.9
                }
            }),
            contentType: "application/json",
            accept: "application/json"
        });

        const response = await client.send(command);
        
        // Decode the response
        const responseBody = JSON.parse(new TextDecoder().decode(response.body));
        console.log("Nova Lite response:", responseBody);
        
        // Extract the text from response
        return responseBody.results?.[0]?.outputText || "I couldn't process that request.";
    } catch (error) {
        console.error("Nova Lite Error:", error);
        return "Sorry, I'm having trouble connecting to my AI services. Please check your AWS credentials.";
    }
}

export async function analyzeImage(imageBase64: string, prompt: string): Promise<string> {
    try {
        console.log("Analyzing image with prompt:", prompt);
        
        const command = new InvokeModelCommand({
            modelId: "amazon.nova-pro-v1:0", // Nova Pro with multimodal
            body: JSON.stringify({
                inputText: prompt,
                image: imageBase64,
                taskType: "TEXT_AND_IMAGE"
            }),
            contentType: "application/json",
            accept: "application/json"
        });

        const response = await client.send(command);
        
        const responseBody = JSON.parse(new TextDecoder().decode(response.body));
        console.log("Image analysis response:", responseBody);
        
        return responseBody.results?.[0]?.outputText || "I couldn't analyze the image.";
    } catch (error) {
        console.error("Image Analysis Error:", error);
        return "Image analysis failed. Please try again.";
    }
}

// Helper function for voice processing (will be expanded with Nova Sonic)
export async function processVoiceAudio(audioBase64: string): Promise<string> {
    try {
        // This is a placeholder for Nova Sonic integration
        // For now, return a mock response
        console.log("Processing voice audio...");
        
        // In production, you would:
        // 1. Send audio to Nova Sonic for speech-to-speech
        // 2. Process the text through Nova Lite
        // 3. Return audio response
        
        return JSON.stringify({
            text: "Ndagukomeje. Ni iki wifuza kumenya ku bihinwa byawe? (I'm listening. What would you like to know about your crops?)",
            audio: null // Would contain base64 audio response
        });
    } catch (error) {
        console.error("Voice Processing Error:", error);
        return JSON.stringify({
            text: "Sorry, I couldn't process your voice request.",
            audio: null
        });
    }
}