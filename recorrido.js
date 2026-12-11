const video = document.querySelector("#video-galeria");
const control = document.querySelector(".reproduccion");
const label = document.querySelector(".reproduccion-etiqueta");
const status = document.querySelector(".estado-video");

if (video && control && label && status) {
  video.controls = false;
  control.hidden = false;

  control.addEventListener("click", async () => {
    if (control.getAttribute("aria-busy") === "true") return;

    if (!video.paused) {
      video.pause();
      return;
    }

    control.setAttribute("aria-busy", "true");
    status.hidden = true;

    try {
      await video.play();
    } catch {
      status.hidden = false;
    } finally {
      control.removeAttribute("aria-busy");
    }
  });

  video.addEventListener("play", () => {
    label.textContent = "Pausar video";
  });

  video.addEventListener("pause", () => {
    label.textContent = "Reproducir video";
  });

  video.addEventListener("error", () => {
    status.hidden = false;
  });
}
