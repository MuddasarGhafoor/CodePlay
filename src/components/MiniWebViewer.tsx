"use client";

import { useEffect, useState } from "react";

interface MiniWebViewerProps {
  folder: string;
  onClose: () => void;
}

// marks the injected stylesheet so re-loads inside the frame don't stack copies
const SCROLLBAR_STYLE_ID = "miniweb-viewer-hide-scrollbar";

// matches the site's own scroll-without-scrollbar behaviour; only the scrollbar
// is hidden, scrolling and the mini site's layout are left untouched
const HIDE_SCROLLBAR_CSS = `
  html, body {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  html::-webkit-scrollbar,
  body::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`;

export default function MiniWebViewer({ folder, onClose }: MiniWebViewerProps) {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    // html carries overflow-x: hidden, so body overflow never reaches the
    // viewport; the scroll lock has to go on the root element itself.
    const root = document.documentElement;
    const scrollY = root.scrollTop;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = "";
      // scroll-behavior is smooth globally, so an instant jump avoids animating
      // back if a browser clamped the position while scrolling was disabled.
      if (root.scrollTop !== scrollY) {
        root.scrollTo({ top: scrollY, behavior: "instant" });
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setClosing(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // animationend never fires if the animation is skipped or the tab is not
  // compositing, so a timer guarantees the viewer can always be closed
  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(onClose, 400);
    return () => clearTimeout(timer);
  }, [closing, onClose]);

  // the mini sites are served from public/, so the frame is same-origin and its
  // document can be reached; runs again on every in-frame navigation
  const hideFrameScrollbar = (e: React.SyntheticEvent<HTMLIFrameElement>) => {
    try {
      const doc = e.currentTarget.contentDocument;
      if (!doc || doc.getElementById(SCROLLBAR_STYLE_ID)) return;

      const style = doc.createElement("style");
      style.id = SCROLLBAR_STYLE_ID;
      style.textContent = HIDE_SCROLLBAR_CSS;
      (doc.head ?? doc.documentElement).appendChild(style);
    } catch {
      // document not reachable, the frame just keeps its default scrollbar
    }
  };

  return (
    <div
      className={closing ? "miniweb-viewer is-closing" : "miniweb-viewer"}
      onAnimationEnd={(e) => {
        // the window's own animation bubbles up here too, so only the
        // overlay's closing fade should unmount the viewer
        if (closing && e.target === e.currentTarget) onClose();
      }}
    >
      <div className="viewer-window">
        <div className="viewer-bar">
          <span className="viewer-path">
            miniweb <span className="viewer-path-sep">/</span> {folder}
          </span>

          <button
            className="viewer-close"
            onClick={() => setClosing(true)}
            aria-label="Close viewer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6 L18 18 M18 6 L6 18" />
            </svg>
          </button>
        </div>

        <div className="viewer-stage">
          <iframe
            className="viewer-frame"
            src={`/miniweb/${encodeURIComponent(folder)}/index.html`}
            title={folder}
            onLoad={hideFrameScrollbar}
          />
        </div>
      </div>
    </div>
  );
}
