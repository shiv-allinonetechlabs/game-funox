export const toggleFullScreen = (elementId = 'game-element') => {
  const gameFrame = document.getElementById(elementId);

  if (!gameFrame) return;

  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else if (gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen();
  } else if (gameFrame.webkitRequestFullscreen) {
    gameFrame.webkitRequestFullscreen(); // Safari
  } else if (gameFrame.msRequestFullscreen) {
    gameFrame.msRequestFullscreen(); // IE/Edge
  }
};
