import { useState, useEffect } from "react";
import { motion } from "framer-motion";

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

  // Avatar component for hologram
  const HologramAvatar = ({ rotation }: { rotation: number }) => (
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
            scale: isSpeaking ? [1, 1.2, 1] : 1,
            opacity: isSpeaking ? [0.4, 0.8, 0.4] : 0.2,
          }}
          transition={{ duration: 0.8, repeat: isSpeaking ? Infinity : 0 }}
          className="absolute -inset-6 rounded-full bg-gradient-to-r from-[hsl(48,100%,50%)] to-[hsl(0,75%,28%)] blur-2xl"
        />

        {/* Avatar circle */}
        <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[hsl(0,75%,25%)] to-[hsl(0,75%,35%)] border-4 border-[hsl(48,100%,50%)] flex items-center justify-center overflow-hidden">
          {/* AI Icon */}
          <motion.div
            animate={{
              rotate: isSpeaking ? [0, 5, -5, 0] : 0,
            }}
            transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
            className="text-5xl font-bold text-[hsl(48,100%,50%)]"
          >
            WIS
          </motion.div>

          {/* Speaking wave effect */}
          {isSpeaking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              className="absolute inset-0 bg-[hsl(48,100%,50%)]"
            />
          )}
        </div>

        {/* Scanning line */}
        {isSpeaking && (
          <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
            <motion.div
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="h-1 w-full bg-gradient-to-r from-transparent via-[hsl(48,100%,70%)] to-transparent"
            />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* 4-sided hologram pyramid layout */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full max-w-[100vh] max-h-[100vh]">
          {/* Top - 0 degrees */}
          <HologramAvatar rotation={0} />
          
          {/* Bottom - 180 degrees */}
          <HologramAvatar rotation={180} />
          
          {/* Left - 90 degrees counterclockwise */}
          <HologramAvatar rotation={-90} />
          
          {/* Right - 90 degrees clockwise */}
          <HologramAvatar rotation={90} />

          {/* Center glow effect when speaking */}
          {isSpeaking && (
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[hsl(48,100%,50%)] blur-3xl"
            />
          )}
        </div>
      </div>

      {/* Instructions overlay (fades when speaking) */}
      <motion.div
        animate={{ opacity: isSpeaking ? 0 : 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-[hsl(48,100%,50%)] text-sm"
      >
        <p>Place pyramid hologram reflector on this screen</p>
        <p className="text-xs mt-1 text-[hsl(45,30%,70%)]">Interact on the main page to see the hologram talk</p>
      </motion.div>
    </div>
  );
}
