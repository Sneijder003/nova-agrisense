"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMessageCircle, FiCamera, FiMic, FiSend, FiSun, FiCloud, FiDroplet, 
  FiWind, FiThermometer, FiCalendar, FiMapPin, FiUsers, FiAward 
} from 'react-icons/fi';
import { FaLeaf, FaSeedling, FaTint, FaWhatsapp, FaTwitter, FaFacebook } from 'react-icons/fa';
import { BsFillChatFill, BsImageFill, BsMicFill, BsSendFill } from 'react-icons/bs';
import { GiPotato, GiCorn, GiCoffeeBeans, GiBananaBunch, GiPlantSeed } from 'react-icons/gi';
import ImageUploader from './ImageUploader';
import MicButton from './MicButton';

export default function Chat() {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState<string | null>(null);
    const [showImageUpload, setShowImageUpload] = useState(false);
    const [greeting, setGreeting] = useState('');
    const [activeTab, setActiveTab] = useState('ask');
    const [weather, setWeather] = useState({ temp: 24, condition: 'Sunny', humidity: 65 });
    
    const chatEndRef = useRef<HTMLDivElement>(null);

    // Set greeting based on time of day
    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) {
            setGreeting('Mwaramutse 🌅');
        } else if (hour < 17) {
            setGreeting('Mwiriwe ☀️');
        } else {
            setGreeting('Mwiriwe neza 🌙');
        }
    }, []);

    const handleSubmit = async () => {
        if (!question.trim() && !image) return;
        
        setLoading(true);
        setAnswer(null);
        
        // Mock response for demo - In production, this would call your API
        setTimeout(() => {
            const responses = [
                {
                    keywords: ['potato', 'ibirayi', 'blight', 'indwara'],
                    response: {
                        rw: "Ibirayi byawe bishobora kuba bifite indwara y'ibibara. Dore ibyiza byo gukora:\n\n1. Koresha ifumbire igerwaye\n2. Tandukanya ibirayi birwaye n'ibizima\n3. Hinga mu butaka bwiza butemba neza\n4. Koresha imiti igabanya indwara",
                        en: "Your potatoes might have blight. Here's what to do:\n\n1. Use quality fertilizer\n2. Separate diseased from healthy potatoes\n3. Plant in well-drained soil\n4. Use preventive fungicides"
                    }
                },
                {
                    keywords: ['maize', 'ibigori', 'fertilizer', 'ifumbire'],
                    response: {
                        rw: "Ibigori byawe bikeneye ifumbire ikize. Mushobora gukoresha:\n\n1. Ifumbire y'imborera (compost)\n2. Ifumbire ya NPK 17-17-17\n3. Ifumbire ya Urea nyuma y'amezi abiri",
                        en: "Your maize needs rich fertilizer. You can use:\n\n1. Compost manure\n2. NPK 17-17-17 fertilizer\n3. Urea after two months"
                    }
                },
                {
                    keywords: ['coffee', 'ikawa', 'disease', 'indwara'],
                    response: {
                        rw: "Indwara z'ikawa zirwanywa gute:\n\n1. Gukata amashami yanduye\n2. Koresha imiti igerwaye\n3. Gukora insyo nziza\n4. Gutera ibiti bitarwara",
                        en: "Prevent coffee diseases by:\n\n1. Pruning infected branches\n2. Using quality fungicides\n3. Maintaining good drainage\n4. Planting resistant varieties"
                    }
                }
            ];

            // Find matching response or use default
            const matched = responses.find(r => 
                r.keywords.some(k => question.toLowerCase().includes(k))
            );
            
            if (matched) {
                setAnswer(matched.response.rw + "\n\n---\n\n" + matched.response.en);
            } else {
                setAnswer(
                    "Murakoze kubaza! Dushobora kugufasha guhinga neza. Twifuza ko wongera ukabaza ikibazo cyawe gifite amakuru arambuye.\n\n" +
                    "Thank you for asking! We can help you farm better. Please ask your question with more details."
                );
            }
            setLoading(false);
        }, 2000);
    };

    const handleVoiceCapture = async (audioBase64: string) => {
        setLoading(true);
        setTimeout(() => {
            setAnswer("Numvise ijwi ryawe! Ushaka kumenya iki? / I heard your voice! What do you want to know?");
            setLoading(false);
        }, 1500);
    };

    const handleImageUpload = (imageData: string) => {
        setImage(imageData);
        setShowImageUpload(false);
        // Auto-analyze after upload
        setTimeout(() => {
            setAnswer(
                "Napfoye ishusho y'igihingwa cyawe. Bisa nk'igihingwa gifite indwara y'ibara ry'umuhondo. Ukeneye gukoresha ifumbire ya potasiyumu.\n\n" +
                "I've analyzed your crop image. It appears to have yellow spot disease. You need to apply potassium fertilizer."
            );
        }, 1000);
    };

    const quickQuestions = [
        { rw: "Ni iki kibazo n'ibirayi byanjye?", en: "What's wrong with my potatoes?", icon: <GiPotato className="text-3xl" />, color: "from-amber-500 to-amber-600" },
        { rw: "Igihe cyiza cyo gutera ibigori?", en: "Best time to plant maize?", icon: <GiCorn className="text-3xl" />, color: "from-yellow-500 to-yellow-600" },
        { rw: "Indwara z'ikawa nkirengana gute?", en: "Prevent coffee disease?", icon: <GiCoffeeBeans className="text-3xl" />, color: "from-brown-500 to-brown-600" },
        { rw: "Ifumbire ihemeje ku birayi?", en: "Best potato fertilizer?", icon: <GiPlantSeed className="text-3xl" />, color: "from-green-500 to-green-600" },
    ];

    const crops = [
        { name: "Ibirayi", icon: <GiPotato />, color: "bg-amber-100 text-amber-700" },
        { name: "Ibigori", icon: <GiCorn />, color: "bg-yellow-100 text-yellow-700" },
        { name: "Ikawa", icon: <GiCoffeeBeans />, color: "bg-brown-100 text-brown-700" },
        { name: "Ibitoki", icon: <GiBananaBunch />, color: "bg-green-100 text-green-700" },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Hero Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                {[
                    { icon: <FiUsers />, value: "10,000+", label: "Abahinzi bafashwe", sub: "Farmers Helped", color: "from-blue-500 to-blue-600" },
                    { icon: <FiAward />, value: "95%", label: "Kunyurwa", sub: "Satisfaction Rate", color: "from-green-500 to-green-600" },
                    { icon: <FiCalendar />, value: "24/7", label: "Ubufasha buhoraho", sub: "24/7 Support", color: "from-purple-500 to-purple-600" },
                    { icon: <FiMapPin />, value: "30+", label: "Uturere", sub: "Districts", color: "from-orange-500 to-orange-600" },
                ].map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-xl`}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-3xl">{stat.icon}</div>
                            <div className="text-3xl font-bold">{stat.value}</div>
                        </div>
                        <div className="text-lg font-semibold">{stat.label}</div>
                        <div className="text-sm opacity-90">{stat.sub}</div>
                    </motion.div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Weather & Info */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Weather Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white rounded-2xl shadow-xl p-6"
                    >
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <FiCloud className="text-blue-500" />
                            Ibihe by'igihe / Current Weather
                        </h3>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-4xl font-bold text-gray-800">{weather.temp}°C</div>
                                <div className="text-gray-600">{weather.condition}</div>
                                <div className="text-sm text-gray-500 mt-2">Umwanda: {weather.humidity}%</div>
                            </div>
                            <div className="text-6xl">☀️</div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 mt-4">
                            <div className="text-center p-2 bg-blue-50 rounded-lg">
                                <FiThermometer className="mx-auto text-blue-500 mb-1" />
                                <div className="text-xs">Min 18°</div>
                            </div>
                            <div className="text-center p-2 bg-blue-50 rounded-lg">
                                <FiWind className="mx-auto text-blue-500 mb-1" />
                                <div className="text-xs">Wind 12km</div>
                            </div>
                            <div className="text-center p-2 bg-blue-50 rounded-lg">
                                <FiDroplet className="mx-auto text-blue-500 mb-1" />
                                <div className="text-xs">Rain 30%</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Popular Crops */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-xl p-6"
                    >
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <FaSeedling className="text-green-500" />
                            Ibihinwa by'u Rwanda / Local Crops
                        </h3>
                        <div className="space-y-3">
                            {crops.map((crop, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 ${crop.color} rounded-lg flex items-center justify-center text-xl`}>
                                            {crop.icon}
                                        </div>
                                        <span className="font-medium">{crop.name}</span>
                                    </div>
                                    <button className="text-sm text-green-600 hover:text-green-700">Ask →</button>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Tips Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl shadow-xl p-6 text-white"
                    >
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <FiAward />
                            Inama y'umunsi / Tip of the Day
                        </h3>
                        <p className="text-green-100 mb-4">
                            "Hinga ibirayi mu butaka butemba neza kugirango wirinde indwara z'ibara"
                        </p>
                        <p className="text-sm text-green-200">
                            "Plant potatoes in well-drained soil to prevent blight"
                        </p>
                    </motion.div>
                </div>

                {/* Right Column - Chat Area */}
                <div className="lg:col-span-2">
                    {/* Greeting Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 rounded-2xl p-8 mb-6 text-white shadow-2xl"
                    >
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-4xl backdrop-blur-lg">
                                🌾
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold mb-2">{greeting}</h2>
                                <p className="text-xl text-green-100 mb-1">
                                    Ni iki wifuza kumenya ku bihinwa byawe uyu munsi?
                                </p>
                                <p className="text-green-200">
                                    What would you like to know about your crops today?
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image preview */}
                    <AnimatePresence>
                        {image && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="mb-4 relative"
                            >
                                <img
                                    src={image}
                                    alt="Uploaded crop"
                                    className="w-full h-48 object-cover rounded-xl border-4 border-green-500 shadow-lg"
                                />
                                <button
                                    onClick={() => setImage(null)}
                                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 shadow-lg"
                                >
                                    ×
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Input Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-xl p-6 mb-6"
                    >
                        <div className="flex gap-4 mb-4 border-b border-gray-200 pb-4">
                            <button
                                onClick={() => setActiveTab('ask')}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                                    activeTab === 'ask' 
                                        ? 'bg-green-600 text-white' 
                                        : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            >
                                <FiMessageCircle />
                                <span>Ask</span>
                            </button>
                            <button
                                onClick={() => setShowImageUpload(!showImageUpload)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                                    showImageUpload 
                                        ? 'bg-blue-600 text-white' 
                                        : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            >
                                <FiCamera />
                                <span>Upload Photo</span>
                            </button>
                        </div>

                        <textarea
                            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg resize-none"
                            rows={4}
                            placeholder="Andika ikibazo cyawe hano mu Kinyarwanda... (Type your question in Kinyarwanda...)"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                        />

                        <div className="flex items-center gap-3 mt-4">
                            <MicButton onVoiceCapture={handleVoiceCapture} />
                            
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleSubmit}
                                disabled={loading || (!question.trim() && !image)}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition shadow-lg ml-auto"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Rindaho...</span>
                                    </>
                                ) : (
                                    <>
                                        <BsSendFill />
                                        <span>Ohereza</span>
                                    </>
                                )}
                            </motion.button>
                        </div>

                        {/* Image uploader */}
                        <AnimatePresence>
                            {showImageUpload && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-4 overflow-hidden"
                                >
                                    <div className="p-4 border-2 border-dashed border-gray-300 rounded-xl">
                                        <ImageUploader onImageUploaded={handleImageUpload} />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Quick Questions Grid */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                            <BsFillChatFill className="text-green-600" />
                            Ibibazo byihuse / Quick Questions
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {quickQuestions.map((q, idx) => (
                                <motion.button
                                    key={idx}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setQuestion(q.rw)}
                                    className={`p-4 bg-gradient-to-br ${q.color} rounded-xl shadow-lg hover:shadow-xl transition text-white`}
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        {q.icon}
                                        <span className="text-sm opacity-90">{q.en}</span>
                                    </div>
                                    <div className="font-medium text-sm">{q.rw}</div>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Answer Display */}
                    <AnimatePresence>
                        {answer && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6 shadow-xl"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white text-2xl">
                                        🌱
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-green-800 text-lg">
                                            Inama y'umuhinzi
                                        </h3>
                                        <p className="text-sm text-green-600">Farmer's Advice</p>
                                    </div>
                                </div>
                                
                                <div className="prose max-w-none">
                                    <p className="text-gray-800 whitespace-pre-wrap text-lg leading-relaxed">
                                        {answer}
                                    </p>
                                </div>

                                <div className="flex justify-end mt-4 gap-2">
                                    <button
                                        onClick={() => setAnswer(null)}
                                        className="px-4 py-2 text-sm text-green-700 hover:text-green-800"
                                    >
                                        Gufunga
                                    </button>
                                    <button
                                        onClick={() => {
                                            // Share logic here
                                        }}
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm flex items-center gap-2"
                                    >
                                        <FaWhatsapp />
                                        Share
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Loading Overlay */}
            <AnimatePresence>
                {loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-sm"
                        >
                            <div className="relative w-32 h-32 mx-auto mb-4">
                                <div className="absolute inset-0 border-4 border-green-200 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-4xl">
                                    🌱
                                </div>
                            </div>
                            <p className="text-2xl font-semibold text-gray-800 mb-2">Nova iratekereza...</p>
                            <p className="text-gray-600 mb-4">Nova is thinking about your farm...</p>
                            <div className="flex justify-center gap-2">
                                <span className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                                <span className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                <span className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div ref={chatEndRef} />
        </div>
    );
}