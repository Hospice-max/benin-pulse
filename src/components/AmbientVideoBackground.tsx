import { useEffect, useRef } from "react";
import { editorialImages } from "@/lib/images";

interface AmbientVideoBackgroundProps {
  playing?: boolean;
}

export const AmbientVideoBackground = ({
  playing = true,
}: AmbientVideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (!playing || prefersReduced) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Autoplay may be blocked by browser policy; poster remains visible.
      });
    }
  }, [playing]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#f4f6f3] dark:bg-[#0b1210]"
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover scale-[1.03] saturate-[0.95] contrast-[0.98]"
        src="/videos/african-values.mp4"
        poster={editorialImages.ambientPoster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* Soft adaptive editorial veil ensuring crisp contrast in light & dark modes */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f6f7f3]/72 via-[#f2f4ef]/64 to-[#f5f0e6]/76 dark:from-[#09110e]/78 dark:via-[#0b1411]/70 dark:to-[#0f130f]/82 transition-colors duration-300" />

      {/* Warm emerald & golden ambient depth halos */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(960px 640px at 8% 0%, rgba(20, 83, 61, 0.14), transparent 62%), radial-gradient(840px 580px at 94% 6%, rgba(180, 123, 30, 0.14), transparent 60%)",
        }}
      />

      {/* Whisper-subtle geometric pattern echoing West African woven textiles */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.045] dark:opacity-[0.06] text-[#14533d] dark:text-[#d9a648]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="benin-weave"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 6 L58 32 L32 58 L6 32 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
            />
            <path
              d="M32 18 L46 32 L32 46 L18 32 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.55"
            />
            <circle cx="32" cy="32" r="1.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#benin-weave)" />
      </svg>
    </div>
  );
};
