/**
 * Vidéo de présentation : fichier local, rien n'est téléchargé avant le clic (preload="none").
 * Avec JavaScript, un bouton lecture est posé sur l'affiche ; sans JavaScript, les commandes natives suffisent.
 */
export function initPresentation(): void {
  document.querySelectorAll<HTMLElement>(".presentation__media").forEach((box) => {
    const video = box.querySelector<HTMLVideoElement>("video");
    if (!video) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "presentation__play";
    button.setAttribute("aria-label", "Lire la vidéo de présentation de DaybyDoc");
    button.innerHTML =
      '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"></path></svg>';
    box.appendChild(button);
    video.addEventListener("play", () => button.remove());
    button.addEventListener("click", () => {
      void video.play();
      video.focus();
    });
  });
}
