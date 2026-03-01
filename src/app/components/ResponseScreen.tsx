import { Play, Pause, Save, Video, RotateCcw, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface ResponseScreenProps {
  onReset: () => void;
}

export function ResponseScreen({ onReset }: ResponseScreenProps) {
  const VIDEO_TOTAL_SECONDS = 600;
  const HIGHLIGHT_START_SECONDS = 132;
  const HIGHLIGHT_DURATION_SECONDS = 30;
  const HIGHLIGHT_END_SECONDS = HIGHLIGHT_START_SECONDS + HIGHLIGHT_DURATION_SECONDS;

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [currentVideoTime, setCurrentVideoTime] = useState(HIGHLIGHT_START_SECONDS);
  const [isSaved, setIsSaved] = useState(false);
  const [helpfulFeedback, setHelpfulFeedback] = useState<boolean | null>(null);

  useEffect(() => {
    setAudioProgress(0);
    setIsPlayingAudio(true);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isPlayingAudio && audioProgress < 100) {
      interval = setInterval(() => {
        setAudioProgress((prev) => {
          const nextProgress = prev + 2;
          if (nextProgress >= 100) {
            setIsPlayingAudio(false);
            return 0;
          }
          return nextProgress;
        });
      }, 100);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingAudio, audioProgress]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isPlayingVideo && currentVideoTime < HIGHLIGHT_END_SECONDS) {
      interval = setInterval(() => {
        setCurrentVideoTime((prev) => {
          if (prev >= HIGHLIGHT_END_SECONDS) {
            setIsPlayingVideo(false);
            return HIGHLIGHT_END_SECONDS;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingVideo, currentVideoTime, HIGHLIGHT_END_SECONDS]);

  const handlePlayPauseAudio = () => {
    if (audioProgress >= 100) {
      setAudioProgress(0);
      setIsPlayingAudio(true);
    } else {
      setIsPlayingAudio(!isPlayingAudio);
    }
  };

  const handleSave = () => {
    setIsSaved(true);
  };

  const handlePlayPauseVideo = () => {
    if (currentVideoTime >= HIGHLIGHT_END_SECONDS) {
      setCurrentVideoTime(HIGHLIGHT_START_SECONDS);
      setIsPlayingVideo(true);
      return;
    }
    setIsPlayingVideo(!isPlayingVideo);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full bg-[#F8F8F8]">
      {/* Top Section - Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Your Question */}
        <div className="mb-6">
          <h3 className="text-[#222222] mb-3 text-lg" style={{ fontWeight: 700 }}>
            सवाल
          </h3>
          <div className="bg-white border-4 border-[#444444] rounded-2xl p-5 shadow-md">
            <p className="text-[#222222] text-lg" style={{ fontWeight: 600 }}>
              "सर्दी में गेहूं बुवाई के लिए मिट्टी कैसे तैयार करूं?"
            </p>
          </div>
        </div>

        {/* Audio Summary */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Volume2 className="w-7 h-7 text-[#009C9C]" strokeWidth={3} />
            <h3 className="text-[#222222] text-lg" style={{ fontWeight: 700 }}>
              ऑडियो छोटा जवाब
            </h3>
          </div>
          
          <div className="bg-white border-4 border-[#009C9C] rounded-2xl p-6 shadow-md">
            <div className="flex justify-center mb-5">
              <motion.button
                whileTap={{ scale: 1.05 }}
                onClick={handlePlayPauseAudio}
                className="w-16 h-16 rounded-full bg-[#009C9C] text-white flex items-center justify-center border-4 border-[#008A8A] shadow-lg"
                aria-label={isPlayingAudio ? 'Pause audio answer' : 'Play audio answer'}
              >
                {isPlayingAudio ? (
                  <Pause className="w-8 h-8" strokeWidth={3} />
                ) : (
                  <Play className="w-8 h-8 ml-0.5" strokeWidth={3} />
                )}
              </motion.button>
            </div>

            {/* Progress Bar - Much Thicker */}
            <div className="mb-5">
              <div className="w-full h-5 bg-[#E0E0E0] rounded-full overflow-hidden border-2 border-[#009C9C]">
                <div 
                  className="h-full bg-[#009C9C] transition-all duration-100"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
            </div>
            
            {/* Time Display - Larger */}
            <div className="flex justify-between mb-2">
              <span className="text-[#009C9C] text-xl" style={{ fontWeight: 700 }}>
                {Math.floor(audioProgress * 0.15)}s
              </span>
              <span className="text-[#444444] text-xl" style={{ fontWeight: 600 }}>
                15s
              </span>
            </div>
          </div>
        </div>

        {/* Video Guide */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Video className="w-7 h-7 text-[#FF8C00]" strokeWidth={3} />
            <h3 className="text-[#222222] text-lg" style={{ fontWeight: 700 }}>
              विशेषज्ञ वीडियो जवाब
            </h3>
          </div>
          
          <div className="bg-white border-4 border-[#FF8C00] rounded-2xl overflow-hidden shadow-md">
            {/* Video Thumbnail */}
            <div className="relative bg-[#E0E0E0] aspect-video flex items-center justify-center">
              <motion.div
                whileTap={{ scale: 1.05 }}
                className="w-24 h-24 rounded-full bg-[#FF8C00] flex items-center justify-center cursor-pointer shadow-xl border-4 border-white"
                onClick={handlePlayPauseVideo}
              >
                {isPlayingVideo ? (
                  <Pause className="w-12 h-12 text-white" strokeWidth={3} />
                ) : (
                  <Play className="w-12 h-12 text-white ml-1" strokeWidth={3} />
                )}
              </motion.div>
            </div>
            
            {/* Video Info */}
            <div className="p-5 bg-[#FFF5E6]">
              <p className="text-[#222222] mb-2 text-lg" style={{ fontWeight: 700 }}>
                मिट्टी की तैयारी
              </p>
              <div className="mt-4">
                <div className="relative w-full h-3 bg-[#E0E0E0] rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 h-full bg-[#FF8C00]"
                    style={{
                      left: `${(HIGHLIGHT_START_SECONDS / VIDEO_TOTAL_SECONDS) * 100}%`,
                      width: `${(HIGHLIGHT_DURATION_SECONDS / VIDEO_TOTAL_SECONDS) * 100}%`,
                    }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#D9534F] border border-white"
                    style={{
                      left: `${(currentVideoTime / VIDEO_TOTAL_SECONDS) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 text-sm text-[#444444]" style={{ fontWeight: 600 }}>
                <span>क्लिप: 2:12 - 2:42 (30 सेकंड)</span>
                <span>{formatTime(currentVideoTime)} / 10:00</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="px-3 py-1 rounded-full bg-[#FFE8CC] text-[#8A4B00] text-sm border border-[#FFD199]" style={{ fontWeight: 600 }}>
                  #मिट्टी_तैयारी
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FFE8CC] text-[#8A4B00] text-sm border border-[#FFD199]" style={{ fontWeight: 600 }}>
                  #गेहूं_बुवाई
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FFE8CC] text-[#8A4B00] text-sm border border-[#FFD199]" style={{ fontWeight: 600 }}>
                  #सर्दी_खेती
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Fixed Action Buttons */}
      <div className="px-6 py-6 space-y-4 border-t-4 border-[#444444] bg-white">
        {/* Play/Pause Audio */}
        <motion.button
          whileTap={{ scale: 1.05 }}
          onClick={handlePlayPauseAudio}
          className="w-full bg-[#009C9C] text-white py-7 rounded-2xl flex items-center justify-center gap-3 shadow-xl active:shadow-2xl border-4 border-[#008A8A]"
          style={{ fontWeight: 700 }}
        >
          {isPlayingAudio ? (
            <>
              <Pause className="w-8 h-8" strokeWidth={3} />
              <span className="text-xl">रोकें</span>
            </>
          ) : (
            <>
              <Play className="w-8 h-8" strokeWidth={3} />
              <span className="text-xl">
                {audioProgress >= 100 ? 'दोबारा सुनें' : 'सुनें'}
              </span>
            </>
          )}
        </motion.button>

        {/* Helpfulness Prompt */}
        <div className="bg-[#F8F8F8] border-2 border-[#D9D9D9] rounded-2xl p-4">
          <p className="text-[#222222] text-base mb-3 text-center" style={{ fontWeight: 700 }}>
            क्या यह जवाब आपके लिए मददगार था?
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setHelpfulFeedback(true)}
              className={`py-3 rounded-xl border-2 transition-colors ${
                helpfulFeedback === true
                  ? 'bg-[#009C9C] border-[#008A8A] text-white'
                  : 'bg-white border-[#009C9C] text-[#009C9C]'
              }`}
              style={{ fontWeight: 700 }}
            >
              हाँ
            </button>
            <button
              type="button"
              onClick={() => setHelpfulFeedback(false)}
              className={`py-3 rounded-xl border-2 transition-colors ${
                helpfulFeedback === false
                  ? 'bg-[#FF8C00] border-[#E67E00] text-white'
                  : 'bg-white border-[#FF8C00] text-[#FF8C00]'
              }`}
              style={{ fontWeight: 700 }}
            >
              नहीं
            </button>
          </div>
        </div>

        {/* Secondary Actions Row */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileTap={{ scale: 1.05 }}
            onClick={handleSave}
            className={`py-5 rounded-2xl flex items-center justify-center gap-2 border-4 transition-colors shadow-lg ${
              isSaved 
                ? 'bg-[#009C9C] border-[#008A8A] text-white'
                : 'bg-white border-[#009C9C] text-[#009C9C]'
            }`}
            style={{ fontWeight: 700 }}
          >
            <Save className="w-7 h-7" strokeWidth={3} />
            <span className="text-lg">{isSaved ? 'सेव कर दिया' : 'सेव'}</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 1.05 }}
            onClick={onReset}
            disabled={helpfulFeedback === null}
            className={`py-5 rounded-2xl flex items-center justify-center gap-2 border-4 shadow-lg transition-opacity ${
              helpfulFeedback === null
                ? 'bg-[#F5F5F5] border-[#BDBDBD] text-[#9E9E9E] cursor-not-allowed opacity-70'
                : 'bg-white border-[#FF8C00] text-[#FF8C00]'
            }`}
            style={{ fontWeight: 700 }}
          >
            <RotateCcw className="w-7 h-7" strokeWidth={3} />
            <span className="text-lg">नया सवाल</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}