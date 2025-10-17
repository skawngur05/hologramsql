import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AvatarDisplay } from "@/components/hologram/AvatarDisplay";
import { ChatInterface } from "@/components/hologram/ChatInterface";
import { IdleLogo } from "@/components/hologram/IdleLogo";
import { useMutation } from "@tanstack/react-query";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatResponse {
  answer: string;
  speechText: string;
  category: string;
  queryId: string;
}

export default function Hologram() {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          handleSendMessage(transcript);
          setIsListening(false);
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const chatMutation = useMutation({
    mutationFn: async (question: string) => {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, userType: 'visitor' }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      return response.json() as Promise<ChatResponse>;
    },
    onSuccess: (data) => {
      const aiMessage: Message = {
        id: data.queryId,
        text: data.answer,
        isUser: false,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, aiMessage]);

      // Speak the response if not muted
      if (!isMuted && synthRef.current) {
        speakText(data.speechText);
      }
    },
    onError: (error) => {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        text: "I'm sorry, I encountered an error. Please try again.",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    },
  });

  const speakText = (text: string) => {
    if (!synthRef.current) return;

    // Cancel any ongoing speech
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    chatMutation.mutate(text);
  };

  const handleToggleMute = () => {
    setIsMuted(prev => {
      const newMuted = !prev;
      if (newMuted && synthRef.current) {
        synthRef.current.cancel();
        setIsSpeaking(false);
      }
      return newMuted;
    });
  };

  const handleToggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleActivate = () => {
    setIsActive(true);
    
    // Welcome message
    const welcomeMessage: Message = {
      id: 'welcome',
      text: "Hello! I'm the WIS AI Assistant. I'm here to help you learn about Westmead International School. You can ask me about admissions, programs, campus facilities, scholarships, and more!",
      isUser: false,
      timestamp: new Date(),
    };
    
    setMessages([welcomeMessage]);

    if (!isMuted && synthRef.current) {
      speakText("Hello! I'm the WIS AI Assistant. How can I help you today?");
    }
  };

  return (
    <div className="relative w-full h-screen bg-[hsl(0,60%,8%)] overflow-hidden">
      <AnimatePresence mode="wait">
        {!isActive ? (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <IdleLogo onActivate={handleActivate} />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center"
            >
              <p className="text-[hsl(48,100%,50%)] text-lg sm:text-2xl font-semibold mb-2">
                Touch to Activate
              </p>
              <p className="text-[hsl(45,30%,70%)] text-sm sm:text-base">
                Ask me anything about Westmead International School
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="active"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col"
          >
            {/* Header with Avatar */}
            <div className="flex-shrink-0 flex items-center justify-center py-6 sm:py-8 border-b border-[hsl(48,100%,50%)]">
              <AvatarDisplay
                isSpeaking={isSpeaking}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
              />
            </div>

            {/* Chat Interface */}
            <div className="flex-1 overflow-hidden">
              <ChatInterface
                messages={messages}
                onSendMessage={handleSendMessage}
                isTyping={chatMutation.isPending}
                isListening={isListening}
                onToggleListening={handleToggleListening}
              />
            </div>

            {/* Back to idle button */}
            <button
              onClick={() => {
                setIsActive(false);
                setMessages([]);
                if (synthRef.current) {
                  synthRef.current.cancel();
                }
                setIsSpeaking(false);
              }}
              className="absolute top-4 right-4 px-4 py-2 bg-[hsl(0,75%,25%)] text-[hsl(48,100%,50%)] rounded-lg border border-[hsl(48,100%,50%)] hover:bg-[hsl(0,75%,30%)] transition-colors"
            >
              Exit
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
