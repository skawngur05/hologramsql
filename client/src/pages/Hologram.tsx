import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@assets/westmead-removebg-preview_1760715284367.png";

export default function Hologram() {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}/ws`);
    
    ws.onopen = () => {
      console.log('Hologram WebSocket connected');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'speaking') {
          setIsSpeaking(data.isSpeaking);
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return () => {
      ws.close();
    };
  }, []);

  // AI Talking Head component
  const TalkingHead = ({ rotation }: { rotation: number }) => (
    <div 
      className="absolute w-1/3 flex items-center justify-center"
      style={{
        transform: `rotate(${rotation}deg)`,
        transformOrigin: 'center',
        ...(rotation === 0 && { top: 0, left: '50%', transform: `translateX(-50%) rotate(${rotation}deg)` }),
        ...(rotation === 180 && { bottom: 0, left: '50%', transform: `translateX(-50%) rotate(${rotation}deg)` }),
        ...(rotation === -90 && { left: 0, top: '50%', transform: `translateY(-50%) rotate(${rotation}deg)` }),
        ...(rotation === 90 && { right: 0, top: '50%', transform: `translateY(-50%) rotate(${rotation}deg)` })
      }}
    >
      <div className="relative">
        {/* Outer glow ring - pulses when speaking */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="absolute -inset-8 rounded-full bg-gradient-to-r from-[hsl(48,100%,50%)] to-[hsl(0,75%,28%)] blur-2xl"
        />

        {/* Head container */}
        <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-[hsl(0,75%,25%)] to-[hsl(0,75%,35%)] border-4 border-[hsl(48,100%,50%)] flex items-center justify-center overflow-hidden">
          {/* Face */}
          <div className="relative w-full h-full flex flex-col items-center justify-center">
            {/* Eyes */}
            <div className="flex gap-6 mb-2">
              <motion.div 
                animate={{ scaleY: [1, 0.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="w-3 h-3 rounded-full bg-[hsl(48,100%,50%)]"
              />
              <motion.div 
                animate={{ scaleY: [1, 0.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="w-3 h-3 rounded-full bg-[hsl(48,100%,50%)]"
              />
            </div>
            
            {/* Mouth - animates when speaking */}
            <motion.div
              animate={{
                scaleY: [1, 1.5, 1, 1.3, 1],
                scaleX: [1, 0.9, 1, 0.95, 1],
              }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="w-12 h-8 border-b-4 border-[hsl(48,100%,50%)] rounded-b-full mt-2"
            />
            
            {/* Sound waves */}
            <div className="absolute -left-16 top-1/2 -translate-y-1/2">
              {[0, 0.15, 0.3].map((delay, i) => (
                <motion.div
                  key={`left-${i}`}
                  animate={{
                    scale: [0, 1.5],
                    opacity: [0.6, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay,
                  }}
                  className="absolute w-8 h-8 border-2 border-[hsl(48,100%,50%)] rounded-full"
                  style={{ left: i * -12 }}
                />
              ))}
            </div>
            
            <div className="absolute -right-16 top-1/2 -translate-y-1/2">
              {[0, 0.15, 0.3].map((delay, i) => (
                <motion.div
                  key={`right-${i}`}
                  animate={{
                    scale: [0, 1.5],
                    opacity: [0.6, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay,
                  }}
                  className="absolute w-8 h-8 border-2 border-[hsl(48,100%,50%)] rounded-full"
                  style={{ right: i * -12 }}
                />
              ))}
            </div>
          </div>

          {/* Scanning line */}
          <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
            <motion.div
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="h-1 w-full bg-gradient-to-r from-transparent via-[hsl(48,100%,70%)] to-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Logo display for idle state
  const LogoDisplay = ({ rotation }: { rotation: number }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="absolute w-1/3"
      style={{
        transform: `rotate(${rotation}deg)`,
        transformOrigin: 'center',
        ...(rotation === 0 && { top: 0, left: '50%', transform: `translateX(-50%) rotate(${rotation}deg)` }),
        ...(rotation === 180 && { bottom: 0, left: '50%', transform: `translateX(-50%) rotate(${rotation}deg)` }),
        ...(rotation === -90 && { left: 0, top: '50%', transform: `translateY(-50%) rotate(${rotation}deg)` }),
        ...(rotation === 90 && { right: 0, top: '50%', transform: `translateY(-50%) rotate(${rotation}deg)` })
      }}
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 blur-2xl bg-[hsl(48,100%,50%)] opacity-20 animate-pulse" />
        <img
          src={logoImage}
          alt="Westmead"
          className="w-full h-auto relative z-10"
        />
      </div>
    </motion.div>
  );

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* 4-sided hologram pyramid layout */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full max-w-[100vh] max-h-[100vh]">
          <AnimatePresence mode="wait">
            {isSpeaking ? (
              <motion.div
                key="talking"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                {/* Top - 0 degrees */}
                <TalkingHead rotation={0} />
                
                {/* Bottom - 180 degrees */}
                <TalkingHead rotation={180} />
                
                {/* Left - 90 degrees counterclockwise */}
                <TalkingHead rotation={-90} />
                
                {/* Right - 90 degrees clockwise */}
                <TalkingHead rotation={90} />

                {/* Center glow effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.1, 0.3, 0.1],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[hsl(48,100%,50%)] blur-3xl"
                />
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                {/* Top - 0 degrees */}
                <LogoDisplay rotation={0} />
                
                {/* Bottom - 180 degrees */}
                <LogoDisplay rotation={180} />
                
                {/* Left - 90 degrees counterclockwise */}
                <LogoDisplay rotation={-90} />
                
                {/* Right - 90 degrees clockwise */}
                <LogoDisplay rotation={90} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Instructions overlay (fades when speaking) */}
      <motion.div
        animate={{ opacity: isSpeaking ? 0 : 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-[hsl(48,100%,50%)] text-sm pointer-events-none"
      >
        <p>Place pyramid hologram reflector on this screen</p>
        <p className="text-xs mt-1 text-[hsl(45,30%,70%)]">Interact on the main page to see the AI talk</p>
      </motion.div>
    </div>
  );
}
