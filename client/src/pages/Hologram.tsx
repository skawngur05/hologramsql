import { motion } from "framer-motion";
import logoImage from "@assets/westmead-removebg-preview_1760712605788.png";

export default function Hologram() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* 4-sided hologram pyramid layout - no interaction, just display */}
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
        </div>
      </div>
    </div>
  );
}
