'use client';

import { Episode } from "@/lib/api";
import { useState, useRef, useEffect } from "react";

export default function VideoPlayer({ episode, videoId }: { episode: Episode; videoId: string }) {
  const [countdown, setCountdown] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const saveProgress = (currentTime: number) => {
    const progress = {
      videoId,
      episode: episode.chapterIndex,
      timestamp: currentTime,
    };
    localStorage.setItem("continueWatching", JSON.stringify(progress));
  };

  const goToNextEpisode = () => {
    const nextEpisode = episode.chapterIndex + 1;
    window.location.href = `/watch/${videoId}/${nextEpisode}`;
  };

  const goToPreviousEpisode = () => {
    const prevEpisode = episode.chapterIndex - 1;
    if (prevEpisode >= 0) {
      window.location.href = `/watch/${videoId}/${prevEpisode}`;
    }
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    const currentTime = video.currentTime;
    const duration = video.duration;

    saveProgress(currentTime);

    // Show countdown in last 10 seconds
    if (duration - currentTime <= 10 && duration - currentTime > 0) {
      setCountdown(Math.ceil(duration - currentTime));
    } else {
      setCountdown(null);
    }
  };

  const cancelAutoNext = () => {
    setCountdown(null);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  if (!episode.url) {
    return (
      <div className="w-full aspect-video bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <h3 className="text-xl font-semibold mb-2">Video Not Available</h3>
          <p className="text-gray-400">This episode is currently unavailable.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <video
        ref={videoRef}
        controls
        autoPlay
        className="w-full aspect-video"
        src={episode.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={goToNextEpisode}
        poster="/video-poster.jpg"
      >
        <source src={episode.url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Auto-next countdown overlay */}
      {countdown !== null && (
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-6xl font-bold mb-4 text-red-500">{countdown}</div>
            <p className="text-xl mb-4">Next episode starts in...</p>
            <button
              onClick={cancelAutoNext}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition-colors"
            >
              Cancel Auto-Next
            </button>
          </div>
        </div>
      )}

      {/* Episode Navigation Buttons */}
      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 flex flex-col gap-2">
        <button
          onClick={goToPreviousEpisode}
          disabled={episode.chapterIndex === 0}
          className="bg-black/70 hover:bg-black/90 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-3 rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
          title="Previous Episode"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex flex-col gap-2">
        <button
          onClick={goToNextEpisode}
          className="bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
          title="Next Episode"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
