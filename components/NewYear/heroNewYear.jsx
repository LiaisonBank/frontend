"use client";

import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { Barlow } from "next/font/google";

const celebrationFont = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], display: "swap" });

import FireworksCanvas from "./FireworksCanvas";
import styles from "./HeroNewYear.module.scss";

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */


const NEW_YEAR_CONFIG = {
  enabled: true,
  previewMode: true,
  startDate: "2026-12-25T00:00:00+05:30",
  endDate: "2027-01-08T00:00:00+05:30",
};
function isNewYearActive() {
  const now = Date.now();
  return NEW_YEAR_CONFIG.enabled && (NEW_YEAR_CONFIG.previewMode ||
    (now >= Date.parse(NEW_YEAR_CONFIG.startDate) && now < Date.parse(NEW_YEAR_CONFIG.endDate)));
}
function NewYearOverlay() {
  // Bounded 30 FPS fireworks, isolated from video playback.
  return <div className={`${styles.newYearOverlay} ${celebrationFont.className}`}>
    <div className={styles.sunriseGlow} aria-hidden="true" />
    <FireworksCanvas className={styles.optimizedFireworks} />
    <div className={styles.brandSlogan}>
      <h1 id="hero-slogan-title">HAQ SE BHADHO, BHADHO HAQ SE</h1>
      <svg viewBox="0 0 1000 45" preserveAspectRatio="none" aria-hidden="true"><path d="M 4 5 Q 500 65 996 5" fill="none" stroke="#ff7900" strokeWidth="7" strokeLinecap="round" /></svg>
    </div>
    <div className={styles.greeting}>
      <div className={styles.happy} aria-label="HAPPY">{Array.from("HAPPY", (letter, i) => <span key={i} aria-hidden="true" className={styles.animatedLetter} style={{"--i": i}}>{letter === " " ? "\u00a0" : letter}</span>)}</div>
      <div className={styles.wishTitle} aria-label="NEW YEAR">{Array.from("NEW YEAR", (letter, i) => <span key={i} aria-hidden="true" className={styles.animatedLetter} style={{"--i": i}}>{letter === " " ? "\u00a0" : letter}</span>)}</div>
      <div className={styles.yearWrapper}>
        <img
          src="/images/new-year-2027-watercolor.png"
          alt="2027"
          data-fireworks-year="true"
          className={styles.yearImage}
          width={777}
          height={236}
          decoding="async"
        />
      </div>
      <p className={styles.wishes}>New Beginnings. Greater Opportunities.<br/><strong>Continued Growth Together.</strong></p>
      <div className={styles.wishRule} aria-hidden="true">✦</div>
    </div>

  </div>;
}

const WORDS = ["HAQ", "SE", "BHADHO,", "BHADHO", "HAQ", "SE"];

const PARTICLE_COLORS = [
  "rgba(255, 215, 0, 0.15)",
  "rgba(255, 107, 107, 0.1)",
  "rgba(78, 205, 196, 0.1)",
  "rgba(255, 159, 67, 0.1)",
  "rgba(162, 89, 255, 0.1)",
];

const MOBILE_BREAKPOINT = 768;
const SSR_DEFAULT_WIDTH = 1024;
const TYPING_SPEED_MS = 100;
const INITIAL_TYPING_DELAY_MS = 2000;
const RESTART_DELAY_MS = 4000;
const RESTART_GAP_MS = 1500;
const SOUND_STOP_DELAY_MS = 5000;
const CURSOR_BLINK_MS = 500;
const AUDIO_VOLUME = 0.8;

/* -------------------------------------------------------------------------- */
/*                         Video SEO Configuration                             */
/* -------------------------------------------------------------------------- */

const VIDEO_SEO = {
  name: "Liaison Bank Business Licensing and Government Liaison Services",
  description:
    "Liaison Bank provides business licensing, government liaison, compliance and approval services for businesses in Mumbai.",
  uploadDate: "2026-09-20",
  duration: "PT0M30S",
};

/* -------------------------------------------------------------------------- */
/*                        External store subscriptions                        */
/* -------------------------------------------------------------------------- */

const subscribeNoop = () => () => {};
const getIsClientSnapshot = () => true;
const getIsServerSnapshot = () => false;

const subscribeToResize = (callback) => {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
};

const getWidthSnapshot = () =>
  typeof window === "undefined" ? SSR_DEFAULT_WIDTH : window.innerWidth;
const getWidthServerSnapshot = () => SSR_DEFAULT_WIDTH;

/* -------------------------------------------------------------------------- */
/*                            Sound Effect System                             */
/* -------------------------------------------------------------------------- */

class SoundEffectSystem {
  constructor() {
    this.audio = null;
    this.initialized = false;
    this.soundEnabled = true;
  }

  init(src) {
    try {
      if (this.audio) {
        this.initialized = true;
        return true;
      }
      if (!src) {
        this.initialized = true;
        return true;
      }
      this.audio = new Audio(src);
      this.audio.loop = false;
      this.audio.preload = "none"; // don't download until play() is called
      this.audio.volume = AUDIO_VOLUME;
      this.initialized = true;
      return true;
    } catch (err) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("[HeroSlogan] Audio not supported:", err);
      }
      return false;
    }
  }

  play() {
    if (!this.soundEnabled || !this.audio) return;
    try {
      this.audio.currentTime = 0;
      const promise = this.audio.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {});
      }
    } catch {}
  }

  stop() {
    if (!this.audio) return;
    try {
      this.audio.pause();
      this.audio.currentTime = 0;
    } catch {}
  }

  setVolume(volume) {
    if (!this.audio) return;
    this.audio.volume = Math.max(0, Math.min(1, volume));
  }

  setEnabled(enabled) {
    this.soundEnabled = !!enabled;
  }
}

/* -------------------------------------------------------------------------- */
/*                          Typing Slogan (client-only)                       */
/* -------------------------------------------------------------------------- */

function TypingSlogan({
  isMobile,
  soundEnabled,
  playSound,
  stopSound,
  showCursor,
  wordPositions,
  fullText,
}) {
  const [currentCharIndex, setCurrentCharIndex] = useState(-1);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const typingTimerRef = useRef(null);
  const restartTimerRef = useRef(null);
  const stopSoundTimerRef = useRef(null);
  const startTypingRef = useRef(null);

  const startTyping = useCallback(() => {
    const totalChars = fullText.length;
    let index = -1;

    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    setCurrentCharIndex(-1);
    setIsTypingComplete(false);
    playSound();

    typingTimerRef.current = setInterval(() => {
      if (index < totalChars - 1) {
        index += 1;
        setCurrentCharIndex(index);
        return;
      }

      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
      setIsTypingComplete(true);

      stopSoundTimerRef.current = setTimeout(() => {
        stopSound();
        stopSoundTimerRef.current = null;
      }, SOUND_STOP_DELAY_MS);

      restartTimerRef.current = setTimeout(() => {
        setCurrentCharIndex(-1);
        setIsTypingComplete(false);
        restartTimerRef.current = setTimeout(() => {
          startTypingRef.current?.();
        }, RESTART_GAP_MS);
      }, RESTART_DELAY_MS);
    }, TYPING_SPEED_MS);
  }, [fullText, playSound, stopSound]);

  useEffect(() => {
    startTypingRef.current = startTyping;
    return () => {
      startTypingRef.current = null;
    };
  }, [startTyping]);

  useEffect(() => {
    const initialDelay = setTimeout(() => {
      startTypingRef.current?.();
    }, INITIAL_TYPING_DELAY_MS);

    return () => {
      clearTimeout(initialDelay);
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
      if (stopSoundTimerRef.current) clearTimeout(stopSoundTimerRef.current);
      stopSound();
    };
  }, [stopSound]);

  return (
    <span className={styles.sloganLine}>
      {wordPositions.map((wordData) => (
        <span key={`word-${wordData.wordIndex}`} className={styles.wordWrapper}>
          {wordData.chars.map((char, charIdx) => {
            const globalCharIndex = wordData.startIndex + charIdx;
            const isRevealed = currentCharIndex >= globalCharIndex;
            return (
              <span
                key={`char-${globalCharIndex}`}
                className={`${styles.char} ${
                  isRevealed ? styles.charReveal : ""
                }`}
                aria-hidden={!isRevealed}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}

      {/* {!isTypingComplete && (
        <span
          className={`${styles.cursor} ${
            showCursor ? styles.cursorVisible : ""
          }`}
          aria-hidden="true"
        />
      )} */}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                    Static Slogan (SSR + mobile fallback)                   */
/* -------------------------------------------------------------------------- */

function StaticSlogan({ wordPositions }) {
  return (
    <span className={styles.sloganLine}>
      {wordPositions.map((wordData) => (
        <span key={`word-${wordData.wordIndex}`} className={styles.wordWrapper}>
          {wordData.chars.map((char, charIdx) => (
            <span
              key={`char-${wordData.startIndex + charIdx}`}
              className={`${styles.char} ${styles.charStatic}`}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

const HeroSlogan = ({
  videoSrcMp4 = "/bannerMain.mp4",
  videoSrcWebm = "/sloganBanner.webm",
  posterSrc = "/sloganBanner.webp",
  soundSrc = null,
  className = "",
  videoName = VIDEO_SEO.name,
  videoDescription = VIDEO_SEO.description,
  videoUploadDate = VIDEO_SEO.uploadDate,
  videoDuration = VIDEO_SEO.duration,
}) => {
  /* --------------------------- Client + viewport -------------------------- */

  const isClient = useSyncExternalStore(
    subscribeNoop,
    getIsClientSnapshot,
    getIsServerSnapshot
  );

  const viewportWidth = useSyncExternalStore(
    subscribeToResize,
    getWidthSnapshot,
    getWidthServerSnapshot
  );

  const isMobile = viewportWidth < MOBILE_BREAKPOINT;
  const [newYearActive, setNewYearActive] = useState(false);
  useEffect(() => {
    const check = () => setNewYearActive(isNewYearActive());
    check();
    const timer = setInterval(check, 60000);
    return () => clearInterval(timer);
  }, []);

  /* ----------------------------- Motion / data-saver detection ------------ */

  // null on server, boolean on client
  const [shouldPlayVideo, setShouldPlayVideo] = useState(null);

  useEffect(() => {
    if (!isClient) return;

    const conn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;

    const saveData = conn?.saveData === true;
    const slowEffective =
      conn?.effectiveType &&
      ["slow-2g", "2g", "3g"].includes(conn.effectiveType);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isSmallScreen = window.innerWidth < MOBILE_BREAKPOINT;

    // Play video only when: not saving data, not slow, not reduced-motion
    const ok = !saveData && !slowEffective && !prefersReducedMotion;
    setShouldPlayVideo(ok);

    // Log for debugging (remove in prod)
    if (process.env.NODE_ENV !== "production") {
      console.log("[HeroSlogan] video decision", {
        saveData,
        slowEffective,
        prefersReducedMotion,
        isSmallScreen,
        willPlay: ok,
      });
    }
  }, [isClient]);

  /* --------------------------------- State -------------------------------- */

  const [particles, setParticles] = useState([]);
  const showCursor = false;
  const [soundEnabled, setSoundEnabled] = useState(true);

  /* --------------------------------- Refs --------------------------------- */


  const audioUnlockedRef = useRef(false);
  const soundSystemRef = useRef(null);

  if (soundSystemRef.current === null) {
    soundSystemRef.current = new SoundEffectSystem();
  }

  /* ------------------------------ Static data ----------------------------- */

  const fullText = useMemo(() => WORDS.join(""), []);

  const wordPositions = useMemo(() => {
    const lengths = WORDS.map((w) => w.length);
    return WORDS.map((word, wordIndex) => {
      const startIndex = lengths
        .slice(0, wordIndex)
        .reduce((sum, len) => sum + len, 0);
      return {
        word,
        chars: word.split(""),
        startIndex,
        wordIndex,
      };
    });
  }, []);

  /* --------------------------- Video SEO URLs ----------------------------- */

  const videoSeoData = useMemo(() => {
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.liaisonbank.com";

    const makeAbsoluteUrl = (url) => {
      if (!url) return null;
      if (url.startsWith("http://") || url.startsWith("https://")) return url;
      return `${siteUrl}${url.startsWith("/") ? "" : "/"}${url}`;
    };

    return {
      siteUrl,
      contentUrl: makeAbsoluteUrl(videoSrcMp4),
      thumbnailUrl: makeAbsoluteUrl(posterSrc),
      embedUrl: siteUrl,
    };
  }, [videoSrcMp4, posterSrc]);

  /* ----------------------------- Video JSON-LD ---------------------------- */

  const videoJsonLd = useMemo(() => {
    if (!videoSeoData.contentUrl || !videoSeoData.thumbnailUrl) return null;

    return {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: videoName,
      description: videoDescription,
      thumbnailUrl: [videoSeoData.thumbnailUrl],
      uploadDate: videoUploadDate,
      duration: videoDuration,
      contentUrl: videoSeoData.contentUrl,
      embedUrl: videoSeoData.embedUrl,
      publisher: {
        "@type": "Organization",
        name: "Liaison Bank",
        url: videoSeoData.siteUrl,
      },
      isFamilyFriendly: true,
    };
  }, [
    videoName,
    videoDescription,
    videoUploadDate,
    videoDuration,
    videoSeoData,
  ]);

  /* -------------------------------- Callbacks ------------------------------ */

  const unlockAudio = useCallback(() => {
    const system = soundSystemRef.current;
    if (!system || audioUnlockedRef.current) return;
    const ok = system.init(soundSrc);
    if (ok) {
      audioUnlockedRef.current = true;
      system.setEnabled(soundEnabled);
      system.setVolume(AUDIO_VOLUME);
    }
  }, [soundSrc, soundEnabled]);

  const playSound = useCallback(() => {
    const system = soundSystemRef.current;
    if (!system || !soundEnabled || !audioUnlockedRef.current) return;
    system.play();
  }, [soundEnabled]);

  const stopSound = useCallback(() => {
    soundSystemRef.current?.stop();
  }, []);

  /* -------------------------- Cursor blink + audio unlock ------------------ */

  useEffect(() => {
    if (!isClient || newYearActive) return;

    const events = ["click", "touchstart", "keydown"];
    events.forEach((event) =>
      document.addEventListener(event, unlockAudio, { passive: true })
    );

    return () => {
      events.forEach((event) =>
        document.removeEventListener(event, unlockAudio)
      );
    };
  }, [isClient, unlockAudio, newYearActive]);

  /* -------------------------- Particles (deferred) ------------------------- */

  useEffect(() => {
    if (!isClient) return;

    // Skip particles entirely on mobile — visual cost outweighs benefit
    if (isMobile || newYearActive || isNewYearActive()) return;

    const conn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    if (conn?.saveData) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const particleCount = 50;

    const generateParticles = () => {
      const next = new Array(particleCount);
      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 6 + 2;
        const left = Math.random() * 100;
        const duration = Math.random() * 25 + 15;
        const delay = Math.random() * 15;
        const color =
          PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
        const wobble = Math.random() * 20 + 10;

        next[i] = (
          <div
            key={i}
            className={styles.particle}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              background: color,
              boxShadow: `0 0 ${size * 2}px ${color}`,
              "--wobble": `${wobble}px`,
            }}
          />
        );
      }
      setParticles(next);
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    let handle;

    if (hasIdle) {
      handle = window.requestIdleCallback(generateParticles, { timeout: 2000 });
    } else {
      handle = setTimeout(generateParticles, 800);
    }

    return () => {
      if (hasIdle && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(handle);
      } else {
        clearTimeout(handle);
      }
    };
  }, [isClient, isMobile, newYearActive]);

  /* --------------------------- Sound toggle UI ---------------------------- */

  const handleSoundToggle = useCallback(
    (event) => {
      event.stopPropagation();
      const next = !soundEnabled;
      setSoundEnabled(next);
      soundSystemRef.current?.setEnabled(next);
      unlockAudio();
      if (next) {
        playSound();
      } else {
        stopSound();
      }
    },
    [soundEnabled, unlockAudio, playSound, stopSound]
  );

  /* -------------------------------- Render -------------------------------- */

  // Determine if video should render a <video> or just the poster
  // On server: render <video> for SEO (crawlers see it), but no autoplay attrs yet
  // On client: decide based on connection
  const renderVideoElement = isClient ? shouldPlayVideo !== false : true;
  const videoRef = useRef(null);

  // Explicit replay controller; native looping remains enabled.
  useEffect(() => {
    const video = videoRef.current;
    if (!renderVideoElement || !video) return;
    let pending = false;
    let disposed = false;
    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;

    const resume = async () => {
      if (disposed || document.hidden || pending || video.error) return;
      if (video.readyState < 2) return;
      try {
        if (video.ended) video.currentTime = 0;
        if (!video.paused) return;
        pending = true;
        await video.play();
      } catch (error) {
        if (!disposed && error.name !== 'AbortError') {
          console.warn('[HeroSlogan] Video playback:', error);
        }
      } finally {
        pending = false;
      }
    };
    const restart = () => {
      video.currentTime = 0;
      resume();
    };
    video.addEventListener('ended', restart);
    video.addEventListener('canplay', resume);
    document.addEventListener('visibilitychange', resume);
    resume();
    return () => {
      disposed = true;
      video.removeEventListener('ended', restart);
      video.removeEventListener('canplay', resume);
      document.removeEventListener('visibilitychange', resume);
    };
  }, [renderVideoElement, videoSrcMp4, videoSrcWebm]);


  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* VideoObject JSON-LD — SSR'd, crawlable                             */}
      {/* ------------------------------------------------------------------ */}

      {videoJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      <section
        className={`${styles.heroSlogan} ${newYearActive ? styles.newYearMode : ""} ${className}`}
        aria-labelledby="hero-slogan-title"
      >
        {/* Sound toggle — client only */}
        {isClient && soundSrc && !newYearActive && (
          <button
            type="button"
            className={styles.soundToggle}
            onClick={handleSoundToggle}
            aria-label={soundEnabled ? "Mute sound" : "Unmute sound"}
            aria-pressed={soundEnabled}
            data-enabled={soundEnabled}
          >
            <span aria-hidden="true">{soundEnabled ? "🔊" : "🔇"}</span>
          </button>
        )}

        {/* Animated gradient — pure CSS, no cost */}
        {!newYearActive && <div className={styles.animatedGradient} aria-hidden="true" />}

        {/* Particles — only render when we actually generated them */}
        {!newYearActive && particles.length > 0 && (
          <div className={styles.particles} aria-hidden="true">
            {particles}
          </div>
        )}

        <div className={styles.overlay} aria-hidden="true" />

        {/* Hero text */}
        {newYearActive ? <NewYearOverlay /> : (
        <div className={`${styles.sloganContainer} ${styles.visible}`}>
          <div className={styles.sloganTextWrapper}>
            <h1 id="hero-slogan-title" className={styles.sloganText}>
              {isClient && !isMobile ? (
                <TypingSlogan
                  isMobile={isMobile}
                  soundEnabled={soundEnabled}
                  playSound={playSound}
                  stopSound={stopSound}
                  showCursor={showCursor}
                  wordPositions={wordPositions}
                  fullText={fullText}
                />
              ) : (
                <StaticSlogan wordPositions={wordPositions} />
              )}

              {/* SEO supporting text — always SSR'd */}
              <span className={styles.seoText}>
                Business Licensing, Government Liaison and Compliance Services
                for Businesses in Mumbai.
              </span>
            </h1>
          </div>
        </div>

        )}
        {/* Background media */}
        <div className={styles.videoWrapper} aria-hidden="true">
          {renderVideoElement ? (
            <video
              ref={videoRef}
              key={`${videoSrcMp4}-${videoSrcWebm}`}
              className={styles.backgroundVideo}
              autoPlay
              loop={true}
              muted
              playsInline
              preload="auto"
              fetchPriority="high"
              poster={posterSrc}
              width="1280"
              height="720"
              disablePictureInPicture
              controls={false}
            >
              <source src={videoSrcMp4} type="video/mp4" />
              {videoSrcWebm && (
                <source src={videoSrcWebm} type="video/webm" />
              )}
            </video>
          ) : (
            // Data-saver / slow network / reduced motion: just show poster as img
            <img
              className={styles.backgroundPoster}
              src={posterSrc}
              alt=""
              fetchPriority="high"
              decoding="async"
              width="1280"
              height="720"
            />
          )}
        </div>

        {/* Accessible video description — SSR'd for SEO */}
        <p className={styles.videoDescription}>{videoDescription}</p>
      </section>
    </>
  );
};

export default HeroSlogan;