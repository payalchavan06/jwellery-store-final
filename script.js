function scrollToGallery() {
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
}

// Zoom effect on image click
function zoomImage(imgElement) {
  const src = imgElement.src;
  const modal = document.createElement('div');
  modal.style.position = 'fixed';
  modal.style.top = 0;
  modal.style.left = 0;
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.background = 'rgba(0, 0, 0, 0.8)';
  modal.style.display = 'flex';
  modal.style.justifyContent = 'center';
  modal.style.alignItems = 'center';
  modal.style.cursor = 'zoom-out';
  modal.onclick = () => document.body.removeChild(modal);

  const img = document.createElement('img');
  img.src = src;
  img.style.maxWidth = '90%';
  img.style.maxHeight = '90%';
  img.style.borderRadius = '10px';
  modal.appendChild(img);

  document.body.appendChild(modal);
}