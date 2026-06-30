// components/TypingHero.tsx
'use client';

import { useEffect, useRef } from 'react';

export default function TypingHero() {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const element = textRef.current;
    let charIndex = 0;
    let stringIndex = 0;
    let isDeleting = false;
    let timeout: NodeJS.Timeout;

    const strings = [
      "CODEPLAY"
    ];

    const typeSpeed = 120;
    const deleteSpeed = 60;
    const delayBetweenStrings = 1800;

    function type() {
      const currentString = strings[stringIndex];

      if (!isDeleting && charIndex < currentString.length) {
        element.innerHTML = currentString.substring(0, charIndex + 1);
        charIndex++;
        timeout = setTimeout(type, typeSpeed + Math.random() * 40);
      }
      else if (isDeleting && charIndex > 0) {
        element.innerHTML = currentString.substring(0, charIndex - 1);
        charIndex--;
        timeout = setTimeout(type, deleteSpeed);
      }
      else if (!isDeleting && charIndex === currentString.length) {
        if (stringIndex === strings.length - 1) {
          setTimeout(() => {
            isDeleting = true;
            type();
          }, delayBetweenStrings);
        } else {
          setTimeout(() => {
            isDeleting = true;
            type();
          }, delayBetweenStrings);
        }
      }
      else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        timeout = setTimeout(type, 500);
      }
    }

    type();

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <span ref={textRef} className="typedText"></span>
  );
}