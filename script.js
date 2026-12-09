document.querySelectorAll('video').forEach(video => {
  video.muted = true;
  video.volume = 0;
  video.addEventListener('volumechange', () => {
    if (!video.muted || video.volume > 0) {
      video.muted = true;
      video.volume = 0;
    }
  });
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
  });
});
