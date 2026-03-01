import { Mic, Square } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface RecordingScreenProps {
  onStopRecording: () => void;
}

export function RecordingScreen({ onStopRecording }: RecordingScreenProps) {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-between h-full px-6 py-8 bg-[#F8F8F8]">
      {/* Top Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="mb-6">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-36 h-36 rounded-full bg-[#D9534F] flex items-center justify-center relative shadow-xl"
          >
            <Mic className="w-20 h-20 text-white" strokeWidth={3} />
            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-[#D9534F]"
            />
          </motion.div>
        </div>
        
        <div className="mb-4 px-8 py-4 bg-[#D9534F] rounded-full shadow-lg">
          <p className="text-white text-4xl font-mono" style={{ fontWeight: 700 }}>
            {formatTime(duration)}
          </p>
        </div>
        
        <h2 className="text-[#222222] mb-2 text-2xl" style={{ fontWeight: 700 }}>
          सुन रहे हैं
        </h2>
        <p className="text-[#444444] text-lg" style={{ fontWeight: 600 }}>
          सवाल साफ बोलें
        </p>
      </div>

      {/* Bottom Section - Primary Action */}
      <div className="w-full space-y-4">
        <motion.button
          whileTap={{ scale: 1.05 }}
          onClick={onStopRecording}
          className="w-full bg-[#D9534F] text-white py-7 rounded-2xl flex items-center justify-center gap-3 shadow-xl active:shadow-2xl border-4 border-[#C44A46]"
          style={{ fontWeight: 700 }}
        >
          <Square className="w-8 h-8 fill-current" strokeWidth={3} />
          <span className="text-xl">बंद करें</span>
        </motion.button>
        
        <p className="text-center text-[#444444] text-base" style={{ fontWeight: 600 }}>
          खत्म करने को टैप करें
        </p>
      </div>
    </div>
  );
}