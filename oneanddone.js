(function() {
  // Only run on YouTube Shorts pages
  if (!/youtube\.com\/shorts/.test(location.href)) {
    return;
  }

  function handleVideo(video) {
    if (!video) return;

    // Remove 'loop' attribute to prevent automatic replay
    if (video.hasAttribute("loop")) {
      video.removeAttribute("loop");
    }

    // Listen for natural end of video
    video.addEventListener("ended", () => {
      video.pause();
      console.log("Short finished — paused.");
    });
  }

  // Observe for video element appearing dynamically
  new MutationObserver((mutations) => {
    const video = document.querySelector("video");
    if (video) {
      handleVideo(video);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
