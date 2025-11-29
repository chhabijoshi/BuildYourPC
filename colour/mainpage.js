  const tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  document.body.appendChild(tag);

  function onYouTubeIframeAPIReady() {
    player = new YT.Player('build-video', {
      events: {
        'onReady': setupAutoPlayOnScroll
      }
    });
  }

  function setupAutoPlayOnScroll() {
    const videoElement = document.getElementById('build-video');

    // Create IntersectionObserver to detect visibility
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          player.playVideo();   // start when visible
        } else {
          player.pauseVideo();  // pause when off screen
        }
      });
    }, { threshold: 0.5 }); // play when at least half visible

    observer.observe(videoElement);
  }
  // User menu toggle
const userIcon = document.querySelector('.user-icon');
const dropdown = document.querySelector('.dropdown');

userIcon.addEventListener('click', () => {
  dropdown.style.display = dropdown.style.display === 'flex' ? 'none' : 'flex';
});

// Optional: hide dropdown when clicking outside
window.addEventListener('click', (e) => {
  if (!e.target.closest('.user-menu')) {
    dropdown.style.display = 'none';
  }
});
