import { motion } from "framer-motion";
import logoImage from "@assets/westmead-removebg-preview_1760712605788.png";

interface IdleLogoProps {
  onActivate: () => void;
}

export function IdleLogo({ onActivate }: IdleLogoProps) {
  return (
    <div 
      className="relative w-full h-full cursor-pointer bg-black"
      onClick={onActivate}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onActivate()}
    >
      {/* 4-sided hologram pyramid layout */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full max-w-[100vh] max-h-[100vh]">
          {/* Top logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3"
          >
            <div className="relative">
              <div className="absolute inset-0 blur-2xl bg-[hsl(48,100%,50%)] opacity-20 animate-pulse-glow" />
              <img
                src={logoImage}
                alt="Westmead"
                className="w-full h-auto relative z-10"
              />
            </div>
          </motion.div>

          {/* Bottom logo (180° rotated) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 rotate-180"
          >
            <div className="relative">
              <div className="absolute inset-0 blur-2xl bg-[hsl(48,100%,50%)] opacity-20 animate-pulse-glow" />
              <img
                src={logoImage}
                alt="Westmead"
                className="w-full h-auto relative z-10"
              />
            </div>
          </motion.div>

          {/* Left logo (90° counterclockwise) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 -rotate-90"
          >
            <div className="relative">
              <div className="absolute inset-0 blur-2xl bg-[hsl(48,100%,50%)] opacity-20 animate-pulse-glow" />
              <img
                src={logoImage}
                alt="Westmead"
                className="w-full h-auto relative z-10"
              />
            </div>
          </motion.div>

          {/* Right logo (90° clockwise) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 rotate-90"
          >
            <div className="relative">
              <div className="absolute inset-0 blur-2xl bg-[hsl(48,100%,50%)] opacity-20 animate-pulse-glow" />
              <img
                src={logoImage}
                alt="Westmead"
                className="w-full h-auto relative z-10"
              />
            </div>
          </motion.div>

          {/* Center text and interactions */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="text-2xl font-medium text-[hsl(45,30%,98%)] tracking-wide text-center"
            >
              Ask me anything about Westmead
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="mt-4 text-base text-[hsl(45,30%,70%)] tracking-wide text-center"
            >
              Click anywhere to start
            </motion.p>

            <div className="flex gap-3 mt-6">
              {[0, 0.2, 0.4].map((delay, i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay,
                  }}
                  className="w-2 h-2 rounded-full bg-[hsl(48,100%,50%)]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
