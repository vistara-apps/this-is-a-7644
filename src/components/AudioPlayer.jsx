import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AudioPlayer = ({ session, variant = 'minimal' }) => {
  const { currentlyPlaying, setCurrentlyPlaying } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef(null);

  const isCurrentSession = currentlyPlaying?.sessionId === session.sessionId;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentlyPlaying(null);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [session, setCurrentlyPlaying]);

  useEffect(() => {
    if (currentlyPlaying?.sessionId !== session.sessionId && isPlaying) {
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
  }, [currentlyPlaying, session.sessionId, isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setCurrentlyPlaying(null);
    } else {
      // Pause any other playing audio
      setCurrentlyPlaying(session);
      audio.play();
      setIsPlaying(true);
    }
  };

  const skipTime = (seconds) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(duration, audio.currentTime + seconds));
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * duration;
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  if (variant === 'minimal') {
    return (
      <div className="meditation-player rounded-lg p-4">
        <audio ref={audioRef} src={session.audioUrl} preload="metadata" />
        
        <div className="flex items-center space-x-4">
          <button
            onClick={togglePlay}
            className="w-12 h-12 bg-primary hover:bg-primary/90 text-white rounded-full flex items-center justify-center transition-colors shadow-md hover:shadow-lg"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
          
          <div className="flex-1">
            <h4 className="font-semibold text-text-primary mb-1">{session.title}</h4>
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <span>{formatTime(currentTime)}</span>
              <div 
                className="flex-1 h-2 bg-white/30 rounded-full cursor-pointer relative"
                onClick={handleSeek}
              >
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="meditation-player rounded-lg p-6">
      <audio ref={audioRef} src={session.audioUrl} preload="metadata" />
      
      <div className="text-center mb-6">
        <h3 className="text-xl font-playfair font-semibold text-text-primary mb-2">
          {session.title}
        </h3>
        <p className="text-text-secondary">{session.description}</p>
      </div>

      <div className="flex items-center justify-center space-x-6 mb-6">
        <button
          onClick={() => skipTime(-10)}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <SkipBack className="w-5 h-5" />
        </button>
        
        <button
          onClick={togglePlay}
          className="w-16 h-16 bg-primary hover:bg-primary/90 text-white rounded-full flex items-center justify-center transition-colors shadow-lg hover:shadow-xl"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </button>
        
        <button
          onClick={() => skipTime(10)}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-3 text-sm text-text-secondary">
          <span>{formatTime(currentTime)}</span>
          <div 
            className="flex-1 h-3 bg-white/30 rounded-full cursor-pointer relative"
            onClick={handleSeek}
          >
            <div 
              className="h-full bg-primary rounded-full transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="flex items-center space-x-3">
          <Volume2 className="w-4 h-4 text-text-secondary" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="flex-1 h-2 bg-white/30 rounded-full appearance-none cursor-pointer slider"
          />
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;