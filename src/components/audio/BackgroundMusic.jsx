import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

let apiPromise = null;

function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.reject();
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve) => {
    const existingCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof existingCallback === "function") existingCallback();
      resolve(window.YT);
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return apiPromise;
}

const BackgroundMusic = forwardRef(function BackgroundMusic(
  { videoId, startSeconds = 56, volume = 50, visible = false },
  ref,
) {
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const readyRef = useRef(false);
  const wantsPlayRef = useRef(false);
  const startedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const playFromStart = useCallback(
    (player) => {
      try {
        if (!startedRef.current) {
          player.seekTo(startSeconds, true);
          startedRef.current = true;
        }
        player.unMute();
        player.setVolume(volume);
        player.playVideo();
      } catch {
        // Ignore player errors if iframe was torn down
      }
    },
    [startSeconds, volume],
  );

  useImperativeHandle(ref, () => ({
    startFromGesture() {
      wantsPlayRef.current = true;
      if (readyRef.current && playerRef.current) {
        playFromStart(playerRef.current);
      }
    },
  }));

  useEffect(() => {
    let active = true;

    loadYouTubeApi().then((YT) => {
      if (!active || !hostRef.current) return;

      playerRef.current = new YT.Player(hostRef.current, {
        height: "1",
        width: "1",
        videoId,
        playerVars: {
          autoplay: 0,
          start: startSeconds,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (!active) return;
            readyRef.current = true;
            try {
              event.target.setVolume(volume);
            } catch {
              // Ignore player errors if iframe was torn down
            }
            if (wantsPlayRef.current) {
              playFromStart(event.target);
            }
          },
          onStateChange: (event) => {
            if (!active) return;
            if (event.data === YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (event.data === YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (event.data === YT.PlayerState.ENDED) {
              event.target.seekTo(startSeconds, true);
              event.target.playVideo();
            }
          },
        },
      });
    });

    return () => {
      active = false;
      readyRef.current = false;
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup error
      }
      playerRef.current = null;
    };
  }, [videoId, startSeconds, volume, playFromStart]);

  const toggleMusic = () => {
    const player = playerRef.current;
    if (!player || !readyRef.current) {
      wantsPlayRef.current = !wantsPlayRef.current;
      return;
    }

    if (isPlaying) {
      wantsPlayRef.current = false;
      player.pauseVideo();
    } else {
      wantsPlayRef.current = true;
      playFromStart(player);
    }
  };

  return (
    <>
      <div className="bg-music-player" aria-hidden="true">
        <div ref={hostRef} />
      </div>
      {visible && (
        <button
          type="button"
          className={`music-toggle ${isPlaying ? "is-playing" : ""}`}
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <Volume2 size={18} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <VolumeX size={18} strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      )}
    </>
  );
});

export default BackgroundMusic;
