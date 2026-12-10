"use client";

import { useEffect, useState } from "react";

interface VideoDialogProps {
  src: string;
  title: string;
}

const isEmbed = (src: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(src);

export default function VideoDialog({ src, title }: VideoDialogProps) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  /* the page scrolls on the root element, so the lock goes there */
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const scrollY = root.scrollTop;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = "";
      if (root.scrollTop !== scrollY) {
        root.scrollTo({ top: scrollY, behavior: "instant" });
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setClosing(true);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /* animationend never fires if the tab is not compositing, so a timer
     guarantees the dialog can always be closed */
  useEffect(() => {
    if (!closing) return;

    const timer = setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [closing]);

  return (
    <>
      <button
        type="button"
        className="single-project-action-btn watch-demo"
        onClick={() => setOpen(true)}
      >
        <i className="fa-solid fa-play"></i>
        Watch Demo
      </button>

      {open && (
        <div
          className={closing ? "video-dialog is-closing" : "video-dialog"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setClosing(true);
          }}
        >
          <div className="video-window">
            <div className="video-bar">
              <span className="video-title">{title}</span>

              <button
                className="viewer-close"
                onClick={() => setClosing(true)}
                aria-label="Close video"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6 L18 18 M18 6 L6 18" />
                </svg>
              </button>
            </div>

            <div className="video-stage">
              {isEmbed(src) ? (
                <iframe
                  className="video-frame"
                  src={src}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video className="video-frame" src={src} controls autoPlay />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
