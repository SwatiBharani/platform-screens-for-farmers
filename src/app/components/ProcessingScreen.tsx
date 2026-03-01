import { Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export function ProcessingScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-8 bg-[#F8F8F8]">
      <div className="flex flex-col items-center text-center">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="mb-8"
        >
          <Loader2 className="w-24 h-24 text-[#17A2B8]" strokeWidth={3} />
        </motion.div>
        
        <h2 className="text-[#222222] mb-3 text-2xl" style={{ fontWeight: 700 }}>
          सवाल प्रोसेस हो रहा है
        </h2>
        <p className="text-[#17A2B8] max-w-sm text-lg" style={{ fontWeight: 600 }}>
          सही जवाब ढूंढ रहे हैं...
        </p>
      </div>
    </div>
  );
}