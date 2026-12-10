"use client";

import { useEffect, useRef } from "react";

interface TypingHeroProps {
  /* typed one after another, then the list starts again */
  words: string[];
}

const TYPE_SPEED = 120;
const DELETE_SPEED = 60;
const HOLD_TIME = 1800;
const PAUSE_BEFORE_NEXT = 500;

export default function TypingHero({ words }: TypingHeroProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element || words.length === 0) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    /* every timer goes through this one handle, so leaving the page stops the loop */
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[wordIndex];

      if (!isDeleting && charIndex < word.length) {
        charIndex++;
        element.textContent = word.substring(0, charIndex);
        timeout = setTimeout(tick, TYPE_SPEED + Math.random() * 40);
      } else if (!isDeleting) {
        isDeleting = true;
        timeout = setTimeout(tick, HOLD_TIME);
      } else if (charIndex > 0) {
        charIndex--;
        element.textContent = word.substring(0, charIndex);
        timeout = setTimeout(tick, DELETE_SPEED);
      } else {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timeout = setTimeout(tick, PAUSE_BEFORE_NEXT);
      }
    };

    tick();

    return () => clearTimeout(timeout);
  }, [words]);

  /* screen readers get the full sentence from the parent's label instead */
  return <span ref={textRef} className="typedText" aria-hidden="true"></span>;
}
