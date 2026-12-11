"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

interface CoverMediaProps {
  image: string
  title: string
  /* an mp4 in public/, or a youtube or vimeo embed url */
  video?: string
}

/* the floating "Watch demo" button sends this; the cover scrolls into view and plays */
export const PLAY_DEMO = "codeplay:play-demo"

const isEmbed = (src: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(src)
const withAutoplay = (src: string) => `${src}${src.includes("?") ? "&" : "?"}autoplay=1`

/* the big picture under the title. with a demo video it gets a play button,
   and the video plays right here in its place */
export default function CoverMedia({ image, title, video }: CoverMediaProps) {
  const [playing, setPlaying] = useState(false)
  const coverRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<HTMLVideoElement & HTMLIFrameElement>(null)

  /* the play button is gone once pressed, so the keyboard moves on to the
     player; without scrolling, so a glide down from the floating button isn't cut short */
  useEffect(() => {
    if (playing) playerRef.current?.focus({ preventScroll: true })
  }, [playing])

  useEffect(() => {
    if (!video) return

    const play = () => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      coverRef.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" })

      /* already showing: carry on if it was paused */
      const player = playerRef.current
      if (player instanceof HTMLVideoElement) {
        player.play().catch(() => {})
        player.focus({ preventScroll: true })
      } else if (!player) {
        setPlaying(true)
      }
    }

    window.addEventListener(PLAY_DEMO, play)
    return () => window.removeEventListener(PLAY_DEMO, play)
  }, [video])

  return (
    <div ref={coverRef} className={`detail-cover ${video ? "has-video" : ""}`}>
      {playing && video ? (
        isEmbed(video) ? (
          <iframe
            ref={playerRef}
            className="cover-player"
            src={withAutoplay(video)}
            title={`${title} demo video`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <video ref={playerRef} className="cover-player" src={video} controls autoPlay playsInline />
        )
      ) : (
        <>
          <Image
            src={image}
            alt={`${title}, main screen`}
            fill
            priority
            sizes="(max-width: 1168px) 94vw, 1128px"
            className="cover-image"
          />
          {video && (
            <button type="button" className="cover-play" onClick={() => setPlaying(true)}>
              <span className="cover-play-icon" aria-hidden="true">
                <i className="fa-solid fa-play"></i>
              </span>
              <span className="cover-play-label">Watch the demo</span>
            </button>
          )}
        </>
      )}
    </div>
  )
}
