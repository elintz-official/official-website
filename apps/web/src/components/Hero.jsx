"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

const localVideoSrc = "/hero/ev-cinematic.mp4";

const heroFeatures = [
  { label: "Battery-first", value: "Thermal safety engineered for Indian conditions" },
  { label: "Connected", value: "Telemetry-led diagnostics and smarter service loops" },
  { label: "Scalable", value: "EV systems designed for personal and fleet mobility" }
];

export function Hero({ hasProducts = true }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.18
  });

  const videoScale = useTransform(smoothProgress, [0, 1], [1.04, 1.14]);
  const videoY = useTransform(smoothProgress, [0, 1], [0, 80]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(smoothProgress, [0, 1], [1, 0.72]);
  const overlayOpacity = useTransform(smoothProgress, [0, 1], [0.54, 0.74]);

  const textVariants = useMemo(
    () => ({
      hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 },
      visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.8,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }
      })
    }),
    [reducedMotion]
  );

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const mediaQuery = window.matchMedia("(max-width: 767px)");
    if (mediaQuery.matches) {
      return;
    }

    const enableVideo = () => setShouldLoadVideo(true);

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(enableVideo, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(enableVideo, 700);
    return () => window.clearTimeout(timeoutId);
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="premium-hero-shell -mt-[88px] min-h-screen pt-[88px] text-white"
    >
      <div className="premium-hero-media">
        {shouldLoadVideo && videoAvailable ? (
          <motion.video
            className="premium-hero-video"
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster="/hero/hero-poster.svg"
            onError={() => setVideoAvailable(false)}
            style={reducedMotion ? undefined : { scale: videoScale, y: videoY }}
          >
            <source src={localVideoSrc} type="video/mp4" />
          </motion.video>
        ) : (
          <motion.div
            className="premium-hero-poster"
            style={reducedMotion ? undefined : { scale: videoScale, y: videoY }}
          />
        )}
        <motion.div
          className="premium-hero-overlay"
          style={reducedMotion ? undefined : { opacity: overlayOpacity }}
        />
        <div className="premium-hero-gradient" />
        <div className="premium-hero-noise" />
      </div>

      <motion.div
        className="container-shell relative z-10 flex min-h-[calc(100vh-88px)] flex-col justify-between py-10 sm:py-12"
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-4xl pt-10 sm:pt-16 lg:pt-20">
          <motion.p
            className="premium-hero-eyebrow"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            Electric Mobility, Engineered Forward
          </motion.p>

          <motion.h1
            className="premium-hero-title"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.16}
          >
            ELintz is building the next generation of EV mobility from Odisha.
          </motion.h1>

          <motion.p
            className="premium-hero-subtitle"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            From product R&amp;D and intelligent battery systems to support operations and customer
            journeys, this platform is designed to feel as refined as the vehicles it represents.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reducedMotion ? 0 : 0.12,
                  delayChildren: 0.44
                }
              }
            }}
          >
            {[
              ["/contact", "Talk To Sales", "premium-hero-primary"],
              ["/events", "Explore Events", "premium-hero-secondary"]
            ].map(([href, label, className]) => (
              <motion.div
                key={href}
                variants={textVariants}
                whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              >
                <Link href={href} className={className}>
                  {label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="premium-hero-footer">
          <motion.div
            className="premium-hero-stats"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reducedMotion ? 0 : 0.1,
                  delayChildren: 0.56
                }
              }
            }}
          >
            {heroFeatures.map((feature) => (
              <motion.article
                key={feature.label}
                className="premium-hero-stat"
                variants={textVariants}
                whileHover={reducedMotion ? undefined : { y: -4, scale: 1.01 }}
              >
                <p className="premium-hero-stat-label">{feature.label}</p>
                <p className="premium-hero-stat-value">{feature.value}</p>
              </motion.article>
            ))}
          </motion.div>

          {hasProducts ? (
            <motion.a
              href="#product-line"
              className="premium-scroll-cue"
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              animate={
                reducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, y: [0, 8, 0] }
              }
              transition={{
                duration: reducedMotion ? 0 : 2.2,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
                delay: 0.8
              }}
            >
              <span>Scroll</span>
              <span className="premium-scroll-line" />
            </motion.a>
          ) : null}
        </div>
      </motion.div>
    </section>
  );
}
