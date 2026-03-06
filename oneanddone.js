(function() {
  // Only run on YouTube Shorts pages
  if (!/youtube\.com\/shorts/.test(location.href)) {
    return;
  }

  const processedVideos = new WeakSet();

  function handleVideo(video) {
    if (!video || processedVideos.has(video)) return;
    processedVideos.add(video);

    // Remove 'loop' attribute to prevent automatic replay
    if (video.hasAttribute("loop")) {
      video.removeAttribute("loop");
    }

    // Keep removing 'loop' if YouTube re-adds it
    new MutationObserver(() => {
      if (video.hasAttribute("loop")) {
        video.removeAttribute("loop");
      }
    }).observe(video, { attributes: true, attributeFilter: ["loop"] });

    // Listen for natural end of video
    video.addEventListener("ended", () => {
      video.pause();
      console.log("Short finished - paused.");
    });
  }

  // For recognising navigation and resetting processed videos
  let lastUrl = location.href;

  new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      processedVideos = new WeakSet(); // reset on navigation
    }
    
    const video = document.querySelector("video");
    if (video) {
      handleVideo(video);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
