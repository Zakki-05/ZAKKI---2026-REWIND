import React, { useRef } from 'react';
import { CloudRain, Pause, Play, SkipForward, Upload, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from './AudioContext';

export const AudioController: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const {
    isPlaying,
    isMuted,
    volume,
    activeTrack,
    customTrackName,
    rainEnabled,
    togglePlay,
    toggleMute,
    toggleRain,
    setVolume,
    cycleTrack,
    loadCustomTrack,
  } = useAudio();

  const trackLabel =
    activeTrack === 'custom'
      ? customTrackName || 'Custom Score'
      : activeTrack === 'piano'
        ? 'Closing Piano'
        : '2026 Score';

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#151515]/90 px-4 py-2 border border-[#F5F1EA]/12 backdrop-blur-md shadow-2xl"
      role="region"
      aria-label="Audio controls"
    >
      <button
        type="button"
        onClick={togglePlay}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C6A77B]/15 text-[#C6A77B] hover:bg-[#C6A77B]/30 hover:text-[#F5F1EA] transition-colors cursor-pointer"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
      </button>

      <div className="hidden sm:flex flex-col min-w-[92px]">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#A7A29A]">
          Soundtrack
        </span>
        <span className="text-xs font-medium text-[#F5F1EA] truncate">{trackLabel}</span>
      </div>

      <button
        type="button"
        onClick={toggleRain}
        title={rainEnabled ? 'Turn off rain ambience' : 'Add soft rain ambience'}
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${
          rainEnabled
            ? 'bg-[#C6A77B]/20 text-[#C6A77B]'
            : 'text-[#A7A29A] hover:text-[#F5F1EA]'
        }`}
        aria-label={rainEnabled ? 'Turn off rain ambience' : 'Turn on rain ambience'}
      >
        <CloudRain className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={cycleTrack}
        title="Switch between Main Score and Closing Piano"
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#A7A29A] hover:text-[#C6A77B] transition-colors cursor-pointer"
        aria-label="Switch music track"
      >
        <SkipForward className="h-3.5 w-3.5" />
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) loadCustomTrack(file);
          e.target.value = '';
        }}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        title="Load custom audio file"
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#A7A29A] hover:text-[#C6A77B] transition-colors cursor-pointer"
        aria-label="Upload custom music file"
      >
        <Upload className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={toggleMute}
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#A7A29A] hover:text-[#F5F1EA] transition-colors cursor-pointer"
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#C6A77B]" />
        )}
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={isMuted ? 0 : volume}
        onChange={(e) => setVolume(parseFloat(e.target.value))}
        aria-label="Music volume"
        className="w-16 sm:w-20 accent-[#C6A77B] cursor-pointer h-1 bg-[#F5F1EA]/15 rounded-lg"
      />
    </div>
  );
};
