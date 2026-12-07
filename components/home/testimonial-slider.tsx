"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
} from "react";

import type { Testimonial } from "@/config/global-trust";

import { PauseIcon, PlayIcon, QuoteIcon, RatingStarIcon } from "./testimonial-icons";
import styles from "./global-trust-section.module.css";

type TestimonialSliderProps = {
  testimonials: readonly Testimonial[];
};

const AUTOPLAY_DELAY = 5000;

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const testimonialCount = testimonials.length;
  const canNavigate = testimonialCount > 1;
  const normalizedActiveIndex =
    testimonialCount > 0 ? activeIndex % testimonialCount : 0;

  const goTo = useCallback(
    (index: number) => {
      if (!canNavigate) return;
      setActiveIndex((index + testimonialCount) % testimonialCount);
    },
    [canNavigate, testimonialCount],
  );

  const showPrevious = useCallback(() => {
    setActiveIndex((index) =>
      canNavigate ? (index - 1 + testimonialCount) % testimonialCount : index,
    );
  }, [canNavigate, testimonialCount]);

  const showNext = useCallback(() => {
    setActiveIndex((index) =>
      canNavigate ? (index + 1) % testimonialCount : index,
    );
  }, [canNavigate, testimonialCount]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentVisible(document.visibilityState === "visible");
    };

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreference = () =>
      setPrefersReducedMotion(mediaQuery.matches);

    handleMotionPreference();
    mediaQuery.addEventListener("change", handleMotionPreference);
    return () => mediaQuery.removeEventListener("change", handleMotionPreference);
  }, []);

  const autoplayPaused =
    isManuallyPaused ||
    isHovered ||
    hasFocus ||
    !isDocumentVisible ||
    prefersReducedMotion;

  useEffect(() => {
    if (!canNavigate || autoplayPaused) return;

    const timer = window.setInterval(showNext, AUTOPLAY_DELAY);
    return () => window.clearInterval(timer);
  }, [autoplayPaused, canNavigate, showNext]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!canNavigate) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(testimonialCount - 1);
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setHasFocus(false);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (!canNavigate || touchStartX.current === null) return;

    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;

    const distance = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(distance) < 40) return;
    if (distance > 0) showPrevious();
    else showNext();
  }

  if (testimonialCount === 0) {
    return (
      <div className={styles.emptyTestimonial} role="status">
        Explore our portfolio to see the kind of solutions we build.
      </div>
    );
  }

  return (
    <div
      aria-label="Client testimonials"
      aria-roledescription="carousel"
      className={styles.slider}
      onBlur={handleBlur}
      onFocusCapture={() => setHasFocus(true)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
      role="region"
      tabIndex={0}
    >
      <div aria-live="polite" className={styles.slides}>
        {testimonials.map((testimonial, index) => {
          const isActive = index === normalizedActiveIndex;

          return (
            <article
              aria-hidden={!isActive}
              aria-label={`Testimonial ${index + 1} of ${testimonialCount}`}
              aria-roledescription="slide"
              className={`${styles.testimonial} ${isActive ? styles.activeTestimonial : ""}`}
              key={testimonial.id}
              role="group"
            >
              <Image
                alt={testimonial.imageAlt}
                className={styles.clientImage}
                height={80}
                sizes="5rem"
                src={testimonial.image}
                width={80}
              />

              <div className={styles.testimonialBody}>
                <div className={styles.reviewRow}>
                  <QuoteIcon className={styles.quoteIcon} />
                  <p className={styles.review}>{testimonial.review}</p>
                </div>

                <div className={styles.clientRow}>
                  <div>
                    <p className={styles.clientName}>{testimonial.clientName}</p>
                    <p className={styles.designation}>{testimonial.designation}</p>
                    {testimonial.isDemo ? (
                      <p className={styles.demoLabel}>Unverified demo testimonial</p>
                    ) : null}
                  </div>

                  <div
                    aria-label={`${testimonial.rating} out of 5 stars`}
                    className={styles.rating}
                    role="img"
                  >
                    {Array.from({ length: testimonial.rating }, (_, star) => (
                      <RatingStarIcon className={styles.starIcon} key={star} />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {canNavigate ? (
        <button
          aria-label={
            isManuallyPaused
              ? "Resume automatic testimonial rotation"
              : "Pause automatic testimonial rotation"
          }
          aria-pressed={isManuallyPaused}
          className={styles.playbackControl}
          onClick={() => setIsManuallyPaused((paused) => !paused)}
          type="button"
        >
          {isManuallyPaused ? (
            <PlayIcon className={styles.playbackIcon} />
          ) : (
            <PauseIcon className={styles.playbackIcon} />
          )}
        </button>
      ) : null}
    </div>
  );
}
