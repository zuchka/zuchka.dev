const player = document.querySelector('dialog');
const video = player.querySelector('video');

// A plain link still opens the MP4 in another tab or without JavaScript.
for (const link of document.querySelectorAll('.demo[data-description]')) {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!player.showModal) return;
    event.preventDefault();

    player.querySelector('h2').textContent = link.closest('article').querySelector('h2').textContent;
    player.querySelector('p').textContent = link.dataset.description;
    video.src = link.href;
    player.showModal();
    video.play().catch(() => {
      // Native controls remain available when playback requires another tap.
    });
  });
}

player.addEventListener('click', event => {
  if (event.target !== player) return;
  const { left, right, top, bottom } = player.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    player.close();
  }
});

player.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
});
