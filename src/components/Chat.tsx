"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMessageCircle, FiCamera, FiMic, FiSend, FiSun, FiCloud, FiDroplet, 
  FiWind, FiThermometer, FiCalendar, FiMapPin, FiUsers, FiAward,
  FiTrendingUp, FiClock, FiCheckCircle, FiAlertCircle
} from 'react-icons/fi';
import { 
  FaLeaf, FaSeedling, FaTint, FaWhatsapp, FaTwitter, FaFacebook,
  FaRegSmile, FaRegFrown, FaRegMeh, FaRegLaugh, FaStar, FaChartLine
} from 'react-icons/fa';
import { 
  GiPotato, GiCorn, GiCoffeeBeans, GiBananaBunch, GiPlantSeed,
  GiWheat, GiSunflower, GiHarvest, GiIrrigation, GiFertilizer,
  GiInsectJaws, GiFungalInfection, GiWaterDrop, GiSun
} from 'react-icons/gi';
import ImageUploader from './ImageUploader';
import MicButton from './MicButton';

// Types for messages
interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachments?: string[];
  sentiment?: 'positive' | 'neutral' | 'negative';
}

// Crop knowledge base
const cropKnowledge = {
  potatoes: {
    name: "Ibirayi",
    icon: <GiPotato />,
    diseases: [
      { name: "Indwara y'ibara (Blight)", treatment: "Koresha imiti igabanya indwara, tandukanya ibirayi birwaye", severity: "high" },
      { name: "Indwara y'umukara (Blackleg)", treatment: "Koresha ifumbire igerwaye, gabanya amazi", severity: "medium" },
      { name: "Indwara y'ibibara (Scab)", treatment: "Hinga mu butaka butari umwuka, koresha ifumbire", severity: "low" }
    ],
    tips: [
      "Hinga mu butaka butemba neza",
      "Koresha ifumbire ya NPK",
      "Hinga mu gihe cy'izuba"
    ]
  },
  maize: {
    name: "Ibigori",
    icon: <GiCorn />,
    diseases: [
      { name: "Indwara y'ibara (Leaf Blight)", treatment: "Koresha imiti igabanya indwara, gabanya ubushyuhe", severity: "high" },
      { name: "Indwara y'umukara (Smut)", treatment: "Tandukanya ibigori birwaye, koresha ifumbire", severity: "medium" },
      { name: "Indwara y'ibibara (Rust)", treatment: "Koresha imiti igabanya indwara, hinga mu gihe", severity: "low" }
    ],
    tips: [
      "Hinga mu gihe cy'imvura",
      "Koresha ifumbire ya Urea",
      "Hinga mu butaka bwiza"
    ]
  },
  coffee: {
    name: "Ikawa",
    icon: <GiCoffeeBeans />,
    diseases: [
      { name: "Indwara y'ibara (Leaf Rust)", treatment: "Koresha imiti igabanya indwara, gabanya ubushyuhe", severity: "high" },
      { name: "Indwara y'umukara (Berry Disease)", treatment: "Tandukanya imbuto zirwaye, koresha ifumbire", severity: "high" },
      { name: "Indwara y'ibibara (Cercospora)", treatment: "Koresha imiti igabanya indwara", severity: "medium" }
    ],
    tips: [
      "Hinga mu butaka bwiza",
      "Koresha ifumbire ya potasiyumu",
      "Hinga mu gihe cy'izuba"
    ]
  }
};

// Quick responses for common questions
const quickResponses = [
  {
    keywords: ['muraho', 'hello', 'hi', 'hey', 'mwiriwe', 'mwaramutse'],
    response: {
      rw: "Muraho! Ni gute nshobora kugufasha mu buhinzi bwawe uyu munsi?",
      en: "Hello! How can I help you with your farming today?"
    }
  },
  {
    keywords: ['weather', 'ibihe', 'imvura', 'izuba'],
    response: {
      rw: "Ibihe by'igihe: Ubushyuhe 24°C, imvura 12mm, izuba 8h. Hinge mu gihe cy'izuba!",
      en: "Current weather: Temperature 24°C, rainfall 12mm, sunlight 8h. Plant during sunny hours!"
    }
  },
  {
    keywords: ['fertilizer', 'ifumbire', 'manure'],
    response: {
      rw: "Koresha ifumbire ya NPK 17-17-17 cyangwa ifumbire y'imborera. Ikoreshwa buri mezi 3.",
      en: "Use NPK 17-17-17 fertilizer or compost manure. Apply every 3 months."
    }
  }
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Muraho! Ni iki wifuza kumenya ku bihinwa byawe?",
      timestamp: new Date(),
      sentiment: 'positive'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [typingIndicator, setTypingIndicator] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
    }
  }, [input]);

  const analyzeSentiment = (text: string): 'positive' | 'neutral' | 'negative' => {
    const positiveWords = ['murakoze', 'thanks', 'good', 'neza', 'byiza', 'helpful'];
    const negativeWords = ['problem', 'disease', 'indwara', 'difficult', 'tough', 'nibi'];
    
    const lowerText = text.toLowerCase();
    const positiveCount = positiveWords.filter(w => lowerText.includes(w)).length;
    const negativeCount = negativeWords.filter(w => lowerText.includes(w)).length;
    
    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  };

  const getQuickResponse = (input: string) => {
    const lowerInput = input.toLowerCase();
    const match = quickResponses.find(q => 
      q.keywords.some(k => lowerInput.includes(k))
    );
    return match ? match.response : null;
  };

  const handleSend = async () => {
    if (!input.trim() && !image) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
      attachments: image ? [image] : undefined,
      sentiment: analyzeSentiment(input)
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setImage(null);
    setLoading(true);
    setTypingIndicator(true);

    // Simulate typing
    setTimeout(() => {
      setTypingIndicator(false);
      
      // Check for quick response
      const quickResponse = getQuickResponse(userMessage.content);
      
      if (quickResponse) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: quickResponse.rw + "\n\n" + quickResponse.en,
          timestamp: new Date(),
          sentiment: 'positive'
        };
        setMessages(prev => [...prev, assistantMessage]);
        setLoading(false);
        return;
      }

      // Check for crop-specific questions
      let response = "";
      if (userMessage.content.toLowerCase().includes('potato') || userMessage.content.toLowerCase().includes('ibirayi')) {
        response = `**Ibirayi (Potatoes)**\n\n`;
        response += `**Indwara z'ibirayi:**\n`;
        cropKnowledge.potatoes.diseases.forEach(d => {
          response += `• ${d.name}: ${d.treatment}\n`;
        });
        response += `\n**Inama:**\n`;
        cropKnowledge.potatoes.tips.forEach(t => {
          response += `• ${t}\n`;
        });
      } else if (userMessage.content.toLowerCase().includes('maize') || userMessage.content.toLowerCase().includes('ibigori')) {
        response = `**Ibigori (Maize)**\n\n`;
        response += `**Indwara z'ibigori:**\n`;
        cropKnowledge.maize.diseases.forEach(d => {
          response += `• ${d.name}: ${d.treatment}\n`;
        });
        response += `\n**Inama:**\n`;
        cropKnowledge.maize.tips.forEach(t => {
          response += `• ${t}\n`;
        });
      } else if (userMessage.content.toLowerCase().includes('coffee') || userMessage.content.toLowerCase().includes('ikawa')) {
        response = `**Ikawa (Coffee)**\n\n`;
        response += `**Indwara z'ikawa:**\n`;
        cropKnowledge.coffee.diseases.forEach(d => {
          response += `• ${d.name}: ${d.treatment}\n`;
        });
        response += `\n**Inama:**\n`;
        cropKnowledge.coffee.tips.forEach(t => {
          response += `• ${t}\n`;
        });
      } else {
        response = "Murakoze kubaza! Dushobora kugufasha mu buhinzi bwawe. Ushobora kubaza ibijyanye n'ibirayi, ibigori, ikawa, cyangwa ibindi bihinwa.\n\nThank you for asking! We can help with your farming. You can ask about potatoes, maize, coffee, or other crops.";
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date(),
        sentiment: 'positive'
      };
      setMessages(prev => [...prev, assistantMessage]);
      setLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageUpload = (imageData: string) => {
    setImage(imageData);
    setShowImageUpload(false);
    
    // Auto-analyze image
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "Napfoye ishusho y'igihingwa cyawe. Bisa nk'igihingwa gifite indwara y'ibara ry'umuhondo. Ukeneye gukoresha ifumbire ya potasiyumu.\n\nI've analyzed your crop image. It appears to have yellow spot disease. You need to apply potassium fertilizer.",
        timestamp: new Date(),
        sentiment: 'neutral'
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleVoiceCapture = async (audioBase64: string) => {
    setLoading(true);
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "Numvise ijwi ryawe! Ushaka kumenya ibijyanye n'ibirayi?",
        timestamp: new Date(),
        sentiment: 'positive'
      };
      setMessages(prev => [...prev, assistantMessage]);
      setLoading(false);
    }, 1500);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const getSentimentIcon = (sentiment?: 'positive' | 'neutral' | 'negative') => {
    switch(sentiment) {
      case 'positive': return <FaRegLaugh className="text-green-500" />;
      case 'negative': return <FaRegFrown className="text-red-500" />;
      default: return <FaRegMeh className="text-yellow-500" />;
    }
  };

  return (
    <div className="flex flex-col h-[800px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl backdrop-blur-sm">
            🌾
          </div>
          <div>
            <h3 className="font-semibold">Nova AgriSense Assistant</h3>
            <p className="text-xs text-green-100 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
              Online • Ready to help
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-white/10 rounded-lg transition">
            <FiTrendingUp />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-lg transition">
            <FiClock />
          </button>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-gray-50 border-b border-gray-200 p-2 flex gap-2 overflow-x-auto">
        {Object.entries(cropKnowledge).map(([key, crop]) => (
          <button
            key={key}
            onClick={() => setSelectedCrop(key)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition ${
              selectedCrop === key 
                ? 'bg-green-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">{crop.icon}</span>
            <span>{crop.name}</span>
          </button>
        ))}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'user' 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-green-100 text-green-600'
                }`}>
                  {message.type === 'user' ? '👤' : '🌾'}
                </div>

                {/* Message Content */}
                <div>
                  <div className={`rounded-2xl p-3 ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-800 rounded-bl-none'
                  }`}>
                    {/* Sentiment indicator for assistant messages */}
                    {message.type === 'assistant' && message.sentiment && (
                      <div className="flex items-center gap-1 mb-1 text-xs">
                        {getSentimentIcon(message.sentiment)}
                      </div>
                    )}
                    
                    {/* Message text */}
                    <div className="whitespace-pre-wrap text-sm">
                      {message.content}
                    </div>

                    {/* Attachments */}
                    {message.attachments && message.attachments.length > 0 && (
                      <div className="mt-2">
                        <img 
                          src={message.attachments[0]} 
                          alt="Attachment" 
                          className="max-w-full h-auto max-h-48 rounded-lg"
                        />
                      </div>
                    )}
                  </div>

                  {/* Timestamp */}
                  <div className={`text-xs text-gray-500 mt-1 ${
                    message.type === 'user' ? 'text-right' : 'text-left'
                  }`}>
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {typingIndicator && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-gray-100 rounded-2xl p-4 rounded-bl-none">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Image Preview */}
      <AnimatePresence>
        {image && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 pt-4"
          >
            <div className="relative inline-block">
              <img 
                src={image} 
                alt="Preview" 
                className="h-20 w-20 object-cover rounded-lg border-2 border-green-500"
              />
              <button
                onClick={() => setImage(null)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
              >
                ×
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Uploader Modal */}
      <AnimatePresence>
        {showImageUpload && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="absolute bottom-20 left-4 right-4 bg-white rounded-xl shadow-2xl border border-gray-200 p-4 z-10"
          >
            <ImageUploader onImageUploaded={handleImageUpload} />
            <button
              onClick={() => setShowImageUpload(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-end gap-2">
          <div className="flex-1 bg-gray-100 rounded-2xl p-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Andika ikibazo cyawe hano..."
              className="w-full bg-transparent outline-none resize-none max-h-32 px-2 py-1 text-sm"
              rows={1}
            />
            <div className="flex items-center justify-between px-2 pb-1">
              <div className="flex gap-1">
                <button
                  onClick={() => setShowImageUpload(true)}
                  className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-600 transition"
                >
                  <FiCamera size={18} />
                </button>
                <MicButton onVoiceCapture={handleVoiceCapture} />
              </div>
              <button
                onClick={handleSend}
                disabled={!input.trim() && !image}
                className={`p-1.5 rounded-lg transition ${
                  !input.trim() && !image
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                <FiSend size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Action Chips */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {['Indwara z'ibirayi', 'Ifumbire y'ibigori', 'Igihe cyo gutera', 'Ibihe'].map((chip, idx) => (
            <button
              key={idx}
              onClick={() => setInput(chip)}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 whitespace-nowrap transition"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/5 backdrop-blur-[1px] flex items-center justify-center"
          >
            <div className="bg-white rounded-2xl p-6 shadow-2xl text-center">
              <div className="relative w-16 h-16 mx-auto mb-3">
                <div className="absolute inset-0 border-4 border-green-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-2xl">
                  🌱
                </div>
              </div>
              <p className="text-gray-800 font-medium">Nova iratekereza...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}