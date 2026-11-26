"use client";

import { useState } from "react";

export function YouTubeFacade({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        className="yt-frame"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="yt-facade"
      data-youtube={videoId}
      data-title={title}
      onClick={() => setLoaded(true)}
    >
      <span className="yt-play" aria-hidden="true">
        <svg className="ico">
          <use href="#i-play" />
        </svg>
      </span>
      Play NFR video
      <small>The player loads from youtube-nocookie.com when you click</small>
    </button>
  );
}
