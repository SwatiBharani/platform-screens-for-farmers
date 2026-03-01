import React, { useState } from 'react';
import { IdleScreen } from './components/IdleScreen';
import { RecordingScreen } from './components/RecordingScreen';
import { ProcessingScreen } from './components/ProcessingScreen';
import { ResponseScreenNoScroll } from './components/ResponseScreenNoScroll';

type AppState = 'idle' | 'recording' | 'processing' | 'response';

export default function App() {
  const [state, setState] = useState<AppState>('idle');

  const handleStartRecording = () => {
    setState('recording');
  };

  const handleStopRecording = () => {
    setState('processing');
    // Simulate processing time
    setTimeout(() => {
      setState('response');
    }, 2500);
  };

  const handleReset = () => {
    setState('idle');
  };

  return (
    <div className="h-screen max-w-md mx-auto bg-[#F8F8F8] relative overflow-hidden">
      {/* Color Palette Reference (hidden, but available) */}
      <img 
        src="figma:asset/b70ed46cb411b43cf0aed63702820e7532f245b4.png" 
        alt="Color Palette Reference" 
        className="hidden"
      />

      {state !== 'response' && (
        <button
          type="button"
          onClick={() => setState('response')}
          className="absolute top-3 right-3 z-20 bg-[#FF8C00] text-white px-3 py-2 rounded-xl border-2 border-[#E67E00] text-xs shadow-md"
          style={{ fontWeight: 700 }}
        >
          सीधे अंतिम स्क्रीन देखें
        </button>
      )}
      
      {state === 'idle' && <IdleScreen onStartRecording={handleStartRecording} />}
      {state === 'recording' && <RecordingScreen onStopRecording={handleStopRecording} />}
      {state === 'processing' && <ProcessingScreen />}
      {state === 'response' && <ResponseScreenNoScroll onReset={handleReset} />}
    </div>
  );
}