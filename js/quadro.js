/* Liga o quadro da etapa: autoplay mudo no iOS e pausa fora da tela. */
(function () {
  var videos = document.querySelectorAll("video.story-media");
  if (!videos.length) return;
  var story = document.getElementById("story");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seen = true;

  function forceMute(video) {
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
  }

  function active() {
    return document.querySelector("video.story-media.is-on") || videos[0];
  }

  function armGesture(video) {
    if (video.dataset.armed) return;
    video.dataset.armed = "1";
    function go() {
      forceMute(video);
      var pending = video.play();
      if (pending && pending.catch) pending.catch(function () {});
      document.removeEventListener("pointerdown", go);
      document.removeEventListener("touchend", go);
      document.removeEventListener("keydown", go);
    }
    document.addEventListener("pointerdown", go);
    document.addEventListener("touchend", go);
    document.addEventListener("keydown", go);
  }

  function kick(video) {
    if (!video || video.dataset.held === "1") return;
    forceMute(video);
    video.autoplay = true;
    video.setAttribute("autoplay", "");
    video.setAttribute("loop", "");
    var pending = video.play();
    if (pending && pending.catch) pending.catch(function () { armGesture(video); });
  }

  function sync() {
    videos.forEach(function (video) {
      forceMute(video);
      var on = video.classList.contains("is-on");
      var allow = on && seen && !document.hidden && video.dataset.held !== "1";
      if (allow) kick(video);
      else video.pause();
    });
  }

  videos.forEach(function (video) {
    forceMute(video);
    if (reduce) {
      video.dataset.held = "1";
      video.removeAttribute("autoplay");
      video.pause();
    }
  });

  if (reduce) {
    document.documentElement.classList.add("reduce-motion");
    var start = document.getElementById("story-start");
    if (start) {
      start.hidden = false;
      start.addEventListener("click", function () {
        var video = active();
        video.dataset.held = "";
        videos.forEach(function (item) { if (item !== video) item.dataset.held = "1"; });
        kick(video);
        start.hidden = true;
      });
    }
  }

  if (story && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      seen = entries.some(function (entry) { return entry.isIntersecting; });
      sync();
    }, { threshold: 0.2 });
    io.observe(story);
  }

  document.addEventListener("visibilitychange", sync);
  sync();

  window.R2Quadro = { sync: sync, kick: kick, active: active };
})();
