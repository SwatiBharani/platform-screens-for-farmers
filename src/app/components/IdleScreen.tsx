import { Mic, User } from 'lucide-react';
import { motion } from 'motion/react';

interface IdleScreenProps {
  onStartRecording: () => void;
}

export function IdleScreen({ onStartRecording }: IdleScreenProps) {
  return (
    <div className="flex flex-col items-center justify-between h-full px-6 py-8 bg-[#F8F8F8]">
      {/* Top Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="mb-6">
          <div className="w-28 h-28 rounded-full bg-[#28A745] flex items-center justify-center mb-4 shadow-lg">
            <User className="w-14 h-14 text-white" strokeWidth={3} />
          </div>
        </div>
        <h1 className="text-[#222222] mb-3 text-2xl" style={{ fontWeight: 700 }}>
          स्वागत है, बाला
        </h1>
        <p className="text-[#444444] max-w-sm text-lg" style={{ fontWeight: 600 }}>
          खेती का सवाल पूछें, तुरंत वीडियो जवाब पाएं
        </p>
      </div>

      {/* Bottom Section - Primary Action */}
      <div className="w-full space-y-4">
        <motion.button
          whileTap={{ scale: 1.05 }}
          onClick={onStartRecording}
          className="w-full bg-[#FF8C00] text-white py-7 rounded-2xl flex items-center justify-center gap-3 shadow-xl active:shadow-2xl border-4 border-[#E67E00]"
          style={{ fontWeight: 700 }}
        >
          <Mic className="w-8 h-8" strokeWidth={3} />
          <span className="text-xl">सवाल रिकॉर्ड करें</span>
        </motion.button>
        
        <p className="text-center text-[#444444] text-base" style={{ fontWeight: 600 }}>
          शुरू करने को टैप करें
        </p>
      </div>
    </div>
  );
}