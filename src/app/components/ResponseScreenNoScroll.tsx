import { Play, Pause, Save, Video, RotateCcw, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';

interface ResponseScreenNoScrollProps {
  onReset: () => void;
}

export function ResponseScreenNoScroll({ onReset }: ResponseScreenNoScrollProps) {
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
    <div className="h-full overflow-y-auto bg-[#F8F8F8] px-4 py-3">
      <div className="space-y-3 pb-4">
        <div className="bg-white border-2 border-[#444444] rounded-xl p-3">
          <p className="text-xs text-[#666666] mb-1" style={{ fontWeight: 600 }}>
            सवाल
          </p>
          <p className="text-[#222222] text-sm leading-snug" style={{ fontWeight: 700 }}>
            "सर्दी में गेहूं बुवाई के लिए मिट्टी कैसे तैयार करूं?"
          </p>
        </div>

        <div className="grid grid-cols-[1fr_auto] items-center gap-3 bg-white border-2 border-[#009C9C] rounded-xl p-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Volume2 className="w-4 h-4 text-[#009C9C]" strokeWidth={3} />
              <p className="text-sm text-[#222222]" style={{ fontWeight: 700 }}>
                ऑडियो जवाब
              </p>
            </div>
            <div className="w-full h-2 bg-[#E0E0E0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#009C9C] transition-all duration-100"
                style={{ width: `${audioProgress}%` }}
              />
            </div>
            <p className="text-xs text-[#666666] mt-1" style={{ fontWeight: 600 }}>
              {Math.floor(audioProgress * 0.15)}s / 15s
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 1.03 }}
            onClick={handlePlayPauseAudio}
            className="w-12 h-12 rounded-full bg-[#009C9C] text-white flex items-center justify-center border-2 border-[#008A8A]"
            aria-label={isPlayingAudio ? 'Pause audio answer' : 'Play audio answer'}
          >
            {isPlayingAudio ? (
              <Pause className="w-5 h-5" strokeWidth={3} />
            ) : (
              <Play className="w-5 h-5 ml-0.5" strokeWidth={3} />
            )}
          </motion.button>
        </div>

        <div className="bg-white border-2 border-[#FF8C00] rounded-xl overflow-hidden">
          <div className="px-3 pt-3 pb-2 flex items-center gap-2">
            <Video className="w-4 h-4 text-[#FF8C00]" strokeWidth={3} />
            <p className="text-sm text-[#222222]" style={{ fontWeight: 700 }}>
              वीडियो क्लिप
            </p>
          </div>

          <div className="relative bg-[#E0E0E0] aspect-video flex items-center justify-center">
            <motion.button
              whileTap={{ scale: 1.03 }}
              onClick={handlePlayPauseVideo}
              className="w-20 h-20 rounded-full bg-[#FF8C00] text-white flex items-center justify-center border-4 border-white shadow-lg"
              aria-label={isPlayingVideo ? 'Pause video clip' : 'Play video clip'}
            >
              {isPlayingVideo ? (
                <Pause className="w-10 h-10" strokeWidth={3} />
              ) : (
                <Play className="w-10 h-10 ml-1" strokeWidth={3} />
              )}
            </motion.button>
          </div>

          <div className="p-3 bg-[#FFF5E6]">
            <div className="relative w-full h-2 bg-[#E0E0E0] rounded-full overflow-hidden">
              <div
                className="absolute top-0 h-full bg-[#FF8C00]"
                style={{
                  left: `${(HIGHLIGHT_START_SECONDS / VIDEO_TOTAL_SECONDS) * 100}%`,
                  width: `${(HIGHLIGHT_DURATION_SECONDS / VIDEO_TOTAL_SECONDS) * 100}%`,
                }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#D9534F] border border-white"
                style={{
                  left: `${(currentVideoTime / VIDEO_TOTAL_SECONDS) * 100}%`,
                }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-[#666666]" style={{ fontWeight: 600 }}>
              <span>2:12 - 2:42</span>
              <span>{formatTime(currentVideoTime)} / 10:00</span>
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-[#D9D9D9] rounded-xl p-3">
          <p className="text-[#222222] text-sm mb-2" style={{ fontWeight: 700 }}>
            क्या यह जवाब मददगार था?
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setHelpfulFeedback(true)}
              className={`py-2 rounded-lg border-2 text-sm ${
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
              className={`py-2 rounded-lg border-2 text-sm ${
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

        <div className="grid grid-cols-2 gap-2">
          <motion.button
            whileTap={{ scale: 1.03 }}
            onClick={() => setIsSaved(true)}
            className={`py-2.5 rounded-xl flex items-center justify-center gap-1.5 border-2 ${
              isSaved
                ? 'bg-[#009C9C] border-[#008A8A] text-white'
                : 'bg-white border-[#009C9C] text-[#009C9C]'
            }`}
            style={{ fontWeight: 700 }}
          >
            <Save className="w-4 h-4" strokeWidth={3} />
            <span className="text-sm">{isSaved ? 'सेव' : 'सेव'}</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 1.03 }}
            onClick={onReset}
            disabled={helpfulFeedback === null}
            className={`py-2.5 rounded-xl flex items-center justify-center gap-1.5 border-2 ${
              helpfulFeedback === null
                ? 'bg-[#F5F5F5] border-[#BDBDBD] text-[#9E9E9E] cursor-not-allowed opacity-70'
                : 'bg-white border-[#FF8C00] text-[#FF8C00]'
            }`}
            style={{ fontWeight: 700 }}
          >
            <RotateCcw className="w-4 h-4" strokeWidth={3} />
            <span className="text-sm">नया सवाल</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
