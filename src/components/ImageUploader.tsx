"use client";

import { useState } from 'react';

interface ImageUploaderProps {
    onImageUploaded: (imageData: string) => void;
}

export default function ImageUploader({ onImageUploaded }: ImageUploaderProps) {
    const [preview, setPreview] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);

    const handleFile = (file: File) => {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setPreview(result);
                onImageUploaded(result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    return (
        <div className="w-full">
            {!preview ? (
                <div
                    className={`relative border-2 border-dashed rounded-lg p-8 text-center ${
                        dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="space-y-2">
                        <div className="text-4xl">📸</div>
                        <p className="text-gray-700">
                            Drag & drop or click to upload
                        </p>
                        <p className="text-sm text-gray-500">
                            Take a photo of your crop (potatoes, maize, beans, coffee, etc.)
                        </p>
                    </div>
                </div>
            ) : (
                <div className="relative">
                    <img 
                        src={preview} 
                        alt="Preview" 
                        className="max-h-64 rounded-lg mx-auto"
                    />
                    <button
                        onClick={() => setPreview(null)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600"
                    >
                        ×
                    </button>
                    <p className="text-sm text-gray-600 mt-2 text-center">
                        Click × to remove and upload another
                    </p>
                </div>
            )}
        </div>
    );
}