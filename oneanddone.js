(function() {
  //console.log("One & Done - START");    

  let enabled = true; // optimistic default
  let processedVideos = new WeakSet();
  let lastUrl = location.href;

  // Check if extension is enabled before doing anything
  chrome.storage.sync.get({ enabled: true }, ({ enabled: val }) => {
    //console.log("Fetching enabled value: " + val);
    enabled = val;
    getAndHandleVidIfEnabled();
  });

  chrome.storage.onChanged.addListener((changes) => {
    //console.log("Storage changed enabled to: " + changes.enabled.newValue);
    if (changes.enabled) { 
      enabled = changes.enabled.newValue;
    }
  });

  function locationIsShorts(){
    let isShorts = /youtube\.com\/shorts/.test(location.href);
    return isShorts;
  }

  function getAndHandleVidIfEnabled() {
    //console.log("getAndHandleVidIfEnabled - isShorts: " + locationIsShorts() + ", enabled: " + enabled);
  
    if (locationIsShorts() && enabled) {
      const video = document.querySelector("video");
      if (video) {
        handleVideo(video);
      }
    }
  }

  function handleVideo(video) {
    if (!video || processedVideos.has(video)) {
      return;
    }

    //console.log("handleVideo adding to processed");
    processedVideos.add(video);

    //console.log("loop attribute present on setup: " + video.hasAttribute("loop"));

    // Remove 'loop' attribute to prevent automatic replay
    if (video.hasAttribute("loop")) {
      //console.log("removing loop attribute");
      video.removeAttribute("loop");
    }

    // Keep removing 'loop' if YouTube re-adds it
    new MutationObserver((mutations) => {
      if (video.hasAttribute("loop")) {
        //console.log("removing loop attribute");
        video.removeAttribute("loop");
      }
    }).observe(video, { attributes: true, attributeFilter: ["loop"] });

    // Listen for natural end of video
    video.addEventListener("ended", () => {
      video.pause();
      console.log("Short finished - paused.");
    });
  }

  new MutationObserver(() => {
    if (location.href !== lastUrl) {
      const wasShorts = /youtube\.com\/shorts/.test(lastUrl);
      const isShorts = locationIsShorts();
      lastUrl = location.href;

      // When navigating from non-short page to a short,
      // YT somehow does the looping differently and
      // there is no "loop" attribute on the video itself.
      // An extra reload is a workaround to bypass that.
      if (!wasShorts && isShorts) {
        location.reload();
        return;
      }

      processedVideos = new WeakSet(); // reset on navigation
    }
    getAndHandleVidIfEnabled();
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
