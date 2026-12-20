import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Howl, Howler } from 'howler';

import mainSoundtrackUrl from '../../assets/audio/main-soundtrack.mp3';
import ambientPianoUrl from '../../assets/audio/ambient-piano.wav';
import ambientRainUrl from '../../assets/audio/ambient-rain.wav';
import ambientRoomUrl from '../../assets/audio/ambient-room.wav';
import sfxClickUrl from '../../assets/audio/sfx-click.wav';
import sfxTransitionUrl from '../../assets/audio/sfx-transition.wav';
import sfxTypingUrl from '../../assets/audio/sfx-typing.wav';

export type TrackKey = 'main' | 'piano';

interface AudioPrefs {
  volume: number;
  isMuted: boolean;
}

interface AudioContextValue {
  hasStarted: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  activeTrack: TrackKey | 'custom';
  customTrackName: string | null;
  rainEnabled: boolean;
  startJourneyAudio: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
  toggleRain: () => void;
  setVolume: (v: number) => void;
  switchTrack: (track: TrackKey) => void;
  cycleTrack: () => void;
  loadCustomTrack: (file: File) => void;
  playClick: () => void;
  playTransition: () => void;
  playTyping: () => void;
}

const STORAGE_KEY = 'zakki_2026_doc_audio';

const readPrefs = (): AudioPrefs => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
      return {
        volume: typeof parsed.volume === 'number' ? Math.min(1, Math.max(0, parsed.volume)) : 0.65,
        isMuted: Boolean(parsed.isMuted),
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { volume: 0.65, isMuted: false };
};

const AudioCtx = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = readPrefs();
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(initial.isMuted);
  const [volume, setVolumeState] = useState(initial.volume);
  const [activeTrack, setActiveTrack] = useState<TrackKey | 'custom'>('main');
  const [customTrackName, setCustomTrackName] = useState<string | null>(null);
  const [rainEnabled, setRainEnabled] = useState(false);

  const tracksRef = useRef<Record<TrackKey, Howl> | null>(null);
  const ambienceRef = useRef<{ rain: Howl; room: Howl } | null>(null);
  const customHowlRef = useRef<Howl | null>(null);
  const customUrlRef = useRef<string | null>(null);
  const sfxRef = useRef<{ click: Howl; transition: Howl; typing: Howl } | null>(null);
  const activeTrackRef = useRef<TrackKey | 'custom'>('main');
  const isPlayingRef = useRef(false);

  useEffect(() => {
    Howler.mute(initial.isMuted);
    Howler.volume(initial.volume);

    const tracks: Record<TrackKey, Howl> = {
      main: new Howl({ src: [mainSoundtrackUrl], loop: true, volume: 0, preload: true }),
      piano: new Howl({ src: [ambientPianoUrl], loop: true, volume: 0, preload: true }),
    };

    const sfx = {
      click: new Howl({ src: [sfxClickUrl], volume: 0.35, preload: true }),
      transition: new Howl({ src: [sfxTransitionUrl], volume: 0.32, preload: true }),
      typing: new Howl({ src: [sfxTypingUrl], volume: 0.28, preload: true }),
    };

    const ambience = {
      rain: new Howl({ src: [ambientRainUrl], loop: true, volume: 0, preload: true }),
      room: new Howl({ src: [ambientRoomUrl], loop: true, volume: 0, preload: true }),
    };

    tracksRef.current = tracks;
    sfxRef.current = sfx;
    ambienceRef.current = ambience;

    return () => {
      Object.values(tracks).forEach((h) => h.unload());
      Object.values(sfx).forEach((h) => h.unload());
      Object.values(ambience).forEach((h) => h.unload());
      customHowlRef.current?.unload();
      if (customUrlRef.current) URL.revokeObjectURL(customUrlRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ volume, isMuted }));
    } catch {
      // Ignore storage errors
    }
    Howler.mute(isMuted);
    Howler.volume(volume);
  }, [volume, isMuted]);

  const getActiveHowl = useCallback((): Howl | null => {
    if (activeTrackRef.current === 'custom') {
      return customHowlRef.current;
    }
    return tracksRef.current?.[activeTrackRef.current] ?? null;
  }, []);

  const startJourneyAudio = useCallback(() => {
    const current = getActiveHowl();
    if (!current) return;
    if (!hasStarted) setHasStarted(true);
    if (!current.playing()) {
      current.volume(0);
      current.play();
      current.fade(0, 0.72, 1600);
    }
    if (ambienceRef.current && !ambienceRef.current.room.playing()) {
      ambienceRef.current.room.volume(0);
      ambienceRef.current.room.play();
      ambienceRef.current.room.fade(0, 0.22, 1800);
    }
    setIsPlaying(true);
    isPlayingRef.current = true;
    sfxRef.current?.transition.play();
  }, [hasStarted, getActiveHowl]);

  const togglePlay = useCallback(() => {
    if (!hasStarted) {
      startJourneyAudio();
      return;
    }
    const current = getActiveHowl();
    if (!current) return;
    if (isPlayingRef.current) {
      current.fade(current.volume(), 0, 450);
      setTimeout(() => {
        if (!isPlayingRef.current) current.pause();
      }, 480);
      setIsPlaying(false);
      isPlayingRef.current = false;
    } else {
      if (!current.playing()) current.play();
      current.fade(0, 0.72, 700);
      setIsPlaying(true);
      isPlayingRef.current = true;
    }
    sfxRef.current?.click.play();
  }, [hasStarted, startJourneyAudio, getActiveHowl]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const toggleRain = useCallback(() => {
    const rain = ambienceRef.current?.rain;
    if (!rain) return;
    setRainEnabled((prev) => {
      const next = !prev;
      if (next) {
        if (!hasStarted) setHasStarted(true);
        if (!rain.playing()) rain.play();
        rain.fade(0, 0.32, 800);
      } else {
        rain.fade(rain.volume(), 0, 600);
        setTimeout(() => {
          rain.pause();
        }, 620);
      }
      return next;
    });
    sfxRef.current?.click.play();
  }, [hasStarted]);

  const setVolume = useCallback(
    (v: number) => {
      const clamped = Math.min(1, Math.max(0, v));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) setIsMuted(false);
    },
    [isMuted]
  );

  const switchTrack = useCallback((nextTrack: TrackKey) => {
    if (activeTrackRef.current === 'custom') return;
    if (activeTrackRef.current === nextTrack || !tracksRef.current) return;

    const prevTrack = activeTrackRef.current;
    activeTrackRef.current = nextTrack;
    setActiveTrack(nextTrack);

    if (!isPlayingRef.current) return;

    const outgoing = tracksRef.current[prevTrack];
    const incoming = tracksRef.current[nextTrack];

    if (outgoing.playing()) {
      outgoing.fade(outgoing.volume(), 0, 1100);
      setTimeout(() => {
        if (activeTrackRef.current !== prevTrack) outgoing.pause();
      }, 1150);
    }

    if (!incoming.playing()) {
      incoming.volume(0);
      incoming.play();
    }
    incoming.fade(0, 0.72, 1300);
  }, []);

  const cycleTrack = useCallback(() => {
    const next: TrackKey = activeTrackRef.current === 'piano' ? 'main' : 'piano';
    const prev = activeTrackRef.current;
    if (prev === 'custom') customHowlRef.current?.stop();
    activeTrackRef.current = next;
    setActiveTrack(next);

    if (isPlayingRef.current && tracksRef.current) {
      const outgoing = prev === 'custom' ? customHowlRef.current : tracksRef.current[prev];
      const incoming = tracksRef.current[next];
      if (outgoing?.playing()) {
        outgoing.fade(outgoing.volume(), 0, 600);
        setTimeout(() => outgoing.pause(), 650);
      }
      if (!incoming.playing()) {
        incoming.volume(0);
        incoming.play();
      }
      incoming.fade(0, 0.72, 800);
    }
    sfxRef.current?.click.play();
  }, []);

  const loadCustomTrack = useCallback(
    (file: File) => {
      const outgoing = getActiveHowl();
      if (outgoing?.playing()) outgoing.stop();
      customHowlRef.current?.unload();
      if (customUrlRef.current) URL.revokeObjectURL(customUrlRef.current);

      const objectUrl = URL.createObjectURL(file);
      customUrlRef.current = objectUrl;
      const ext = file.name.split('.').pop()?.toLowerCase();

      const customHowl = new Howl({
        src: [objectUrl],
        format: ext ? [ext] : ['mp3', 'wav', 'ogg'],
        loop: true,
        volume: 0,
      });

      customHowlRef.current = customHowl;
      activeTrackRef.current = 'custom';
      setActiveTrack('custom');
      setCustomTrackName(file.name.replace(/\.[^/.]+$/, ''));
      setHasStarted(true);
      setIsPlaying(true);
      isPlayingRef.current = true;

      customHowl.play();
      customHowl.fade(0, 0.72, 900);
    },
    [getActiveHowl]
  );

  const playClick = useCallback(() => {
    if (!hasStarted || isMuted) return;
    sfxRef.current?.click.play();
  }, [hasStarted, isMuted]);

  const playTransition = useCallback(() => {
    if (!hasStarted || isMuted) return;
    sfxRef.current?.transition.play();
  }, [hasStarted, isMuted]);

  const playTyping = useCallback(() => {
    if (!hasStarted || isMuted) return;
    sfxRef.current?.typing.play();
  }, [hasStarted, isMuted]);

  return (
    <AudioCtx.Provider
      value={{
        hasStarted,
        isPlaying,
        isMuted,
        volume,
        activeTrack,
        customTrackName,
        rainEnabled,
        startJourneyAudio,
        togglePlay,
        toggleMute,
        toggleRain,
        setVolume,
        switchTrack,
        cycleTrack,
        loadCustomTrack,
        playClick,
        playTransition,
        playTyping,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}
