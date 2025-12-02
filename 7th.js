function enlargeImage(imgElement) {
  const overlay = document.getElementById("overlay");
  const overlayImg = document.getElementById("overlayImg");

  overlayImg.src = imgElement.src;
  overlay.style.display = "flex";
}

function closeImage() {
  document.getElementById("overlay").style.display = "none";
}