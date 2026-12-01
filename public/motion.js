(() => {
  const button = document.querySelector('.to-top');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function updateButton() { button.hidden = scrollY < Math.min(220, innerHeight * .4); }
  addEventListener('scroll', updateButton, {passive:true});
  addEventListener('pageshow', updateButton);
  updateButton();
  button.addEventListener('click', () => {
    document.querySelector('header a')?.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:reduced.matches ? 'instant' : 'smooth'});
  });
  const video = document.querySelector('.ambient-pour');
  if (!video) return;
  let inView = false;
  function updatePlayback() {
    if (inView && !document.hidden && !reduced.matches) video.play().catch(() => {});
    else video.pause();
  }
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updatePlayback();
  }).observe(video);
  reduced.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
})();
