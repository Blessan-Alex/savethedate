"use client";

import { InviteCopy } from "@/components/InviteCopy";
import { waitForBothMedia } from "@/lib/wait-for-media";
import { useEffect, useRef, useState } from "react";

type InviteProps = {
  videoUrl: string;
  audioUrl: string;
  posterUrl?: string;
};

const DRIFT_THRESHOLD_S = 0.25;
const DRIFT_THROTTLE_MS = 500;

export function Invite({
  videoUrl,
  audioUrl,
  posterUrl = "/poster.jpg",
}: InviteProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const lastVideoTimeRef = useRef(0);
  const lastDriftFixRef = useRef(0);
  const [showPoster, setShowPoster] = useState(true);
  const [textActive, setTextActive] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const audio = audioUrl ? audioRef.current : null;
    if (!video) return;

    let cancelled = false;

    const startTogether = async () => {
      await waitForBothMedia(video, audio);

      if (cancelled) return;

      video.pause();
      audio?.pause();
      video.currentTime = 0;
      if (audio) audio.currentTime = 0;
      lastVideoTimeRef.current = 0;

      try {
        await Promise.all([
          video.play(),
          audio ? audio.play() : Promise.resolve(),
        ]);
      } catch {
        // Unmuted audio may be blocked on iOS until user gesture — Phase 6 device test.
      }
    };

    void startTogether();

    const onTimeUpdate = () => {
      const t = video.currentTime;
      const lastT = lastVideoTimeRef.current;

      if (t < lastT - 0.25) {
        if (audio) {
          audio.currentTime = t;
          void audio.play();
        }
      }

      lastVideoTimeRef.current = t;

      if (!audio) return;
      const now = performance.now();
      if (now - lastDriftFixRef.current < DRIFT_THROTTLE_MS) return;
      if (Math.abs(audio.currentTime - t) > DRIFT_THRESHOLD_S) {
        audio.currentTime = t;
        lastDriftFixRef.current = now;
      }
    };

    video.addEventListener("timeupdate", onTimeUpdate);

    return () => {
      cancelled = true;
      video.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, [audioUrl, videoUrl]);

  const onPlaybackStart = () => {
    setShowPoster(false);
    setTextActive(true);
  };

  if (!videoUrl) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "Invite: NEXT_PUBLIC_VIDEO_URL is missing. Run npm run media:sync and check .env.local.",
      );
    }
    return <div className="min-h-dvh w-full bg-black" />;
  }

  return (
    <div className="invite-scene fixed inset-0 z-0 overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        src={videoUrl}
        poster={posterUrl}
        loop
        muted
        playsInline
        preload="auto"
        onPlaying={onPlaybackStart}
      />
      {showPoster && posterUrl ? (
        <img
          src={posterUrl}
          alt=""
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover"
          aria-hidden
        />
      ) : null}

      <div className="invite-scrim-top pointer-events-none absolute inset-x-0 top-0 z-[2] h-[30%]" aria-hidden />
      <div className="invite-scrim-bottom pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[42%]" aria-hidden />

      <InviteCopy active={textActive} />

      {audioUrl ? (
        <audio ref={audioRef} className="sr-only" src={audioUrl} loop preload="auto" />
      ) : null}
    </div>
  );
}