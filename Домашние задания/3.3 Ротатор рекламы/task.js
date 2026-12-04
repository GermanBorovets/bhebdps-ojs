document.querySelectorAll('.rotator').forEach((rotator) => {
  const cases = Array.from(rotator.querySelectorAll('.rotator__case'));

  if (cases.length === 0) {
    return;
  }

  let activeIndex = cases.findIndex((item) => {
    return item.classList.contains('rotator__case_active');
  });

  if (activeIndex === -1) {
    activeIndex = 0;
  }

  function showCase() {
    cases.forEach((item, index) => {
      item.classList.toggle('rotator__case_active', index === activeIndex);
    });

    const activeCase = cases[activeIndex];
    activeCase.style.color = activeCase.dataset.color || '';

    const speed = Number(activeCase.dataset.speed);
    const delay = Number.isFinite(speed) && speed > 0 ? speed : 1000;

    setTimeout(() => {
      activeIndex = (activeIndex + 1) % cases.length;
      showCase();
    }, delay);
  }

  showCase();
});
